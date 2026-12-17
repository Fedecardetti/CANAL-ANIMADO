// Sube a TikTok los Shorts APROBADOS de un episodio usando la Content Posting API oficial (v2).
// NO PUBLICA NADA: cada Short se envía a la bandeja de Borradores (Inbox) de TikTok (`video.upload`),
// para que el usuario lo revise, pegue el texto y lo publique desde la app (CLAUDE.md, regla 6).
//
//   node subir-tiktok.mjs --configurar                         # crea credenciales-tiktok/cliente.json interactivamente
//   node subir-tiktok.mjs --autorizar                          # una vez: autoriza la cuenta de TikTok
//   node subir-tiktok.mjs --verificar                          # prueba que la autorización siga vigente
//   node subir-tiktok.mjs <NNN-slug> <vN>                      # lista los Shorts y si ya se subieron a TikTok
//   node subir-tiktok.mjs <NNN-slug> <vN> <pieza> --simular    # revisa todo sin conectarse ni subir nada
//   node subir-tiktok.mjs <NNN-slug> <vN> <pieza>              # sube a Borradores (Inbox) de TikTok
//   node subir-tiktok.mjs <NNN-slug> <vN> <pieza> --estado     # consulta el estado de una subida ya hecha
//   node subir-tiktok.mjs <NNN-slug> <vN> <pieza> --repetir    # sube otra vez un Short que ya figura subido
//
// Lee:      episodios/<slug>/publicacion/subida-<vN>.json         manifiesto de piezas del episodio
//           herramientas/credenciales-tiktok/cliente.json         credencial de TikTok Developers (la crea el usuario)
// Escribe:  herramientas/credenciales-tiktok/token.json           autorización guardada
//           episodios/<slug>/publicacion/subidas-tiktok-<vN>.json registro: publish_id, estado y texto listo para pegar
//
// La carpeta credenciales-tiktok/ no entra en git y nadie la lee ni la muestra (ver herramientas/subir-tiktok.md).
// Solo sube Shorts aprobados: tipo "short" y el .mp4 en solo lectura (attrib +R).
import {createHash, randomBytes} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {open} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, join, relative} from 'node:path';
import {createInterface} from 'node:readline/promises';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const API = 'https://open.tiktokapis.com/v2';
const AUTH_URL = 'https://www.tiktok.com/v2/auth/authorize/';
const ALCANCES = ['user.info.basic', 'video.upload'];
const REDIRECT_DEFECTO = 'http://127.0.0.1:3455/callback';

// Límites oficiales de TikTok Content Posting API (FILE_UPLOAD)
const MAX_VIDEO = 4 * 1024 * 1024 * 1024; // 4 GB
const MAX_TROZO_UNICO = 64 * 1024 * 1024; // 64 MB: por debajo se sube en 1 solo bloque
const TAM_TROZO = 10 * 1024 * 1024; // 10 MB para archivos > 64 MB (rango permitido: 5 a 64 MB)

const raiz = fileURLToPath(new URL('../', import.meta.url));
const credDir = join(raiz, 'herramientas', 'credenciales-tiktok');
const clientePath = join(credDir, 'cliente.json');
const tokenPath = join(credDir, 'token.json');
const rel = (p) => relative(raiz, p).replaceAll('\\', '/');
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);
const esperar = (ms) => new Promise((res) => setTimeout(res, ms));

function salir(mensaje) {
  console.error(mensaje);
  process.exit(1);
}

// ============================================================================================
// Utilidades PKCE (TikTok Desktop Login Kit usa SHA-256 en hexadecimal, no base64url) y trozos
// ============================================================================================
export function generarPkce() {
  const alfabeto = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  const bytes = randomBytes(64);
  let verificador = '';
  for (let i = 0; i < bytes.length; i++) verificador += alfabeto[bytes[i] % alfabeto.length];
  const desafio = createHash('sha256').update(verificador).digest('hex');
  return {verificador, desafio};
}

// Regla de TikTok: si el archivo es <= 64 MB va en 1 solo bloque; si supera 64 MB se divide en bloques
// de 10 MB usando Math.floor() porque el último bloque absorbe el resto (nunca usar Math.ceil()).
export function planificarTrozos(tamano) {
  if (tamano <= 0) throw new Error('El archivo está vacío.');
  if (tamano > MAX_VIDEO) throw new Error(`El video pesa ${mb(tamano)} MB (máximo 4 GB).`);
  if (tamano <= MAX_TROZO_UNICO) {
    return {chunkSize: tamano, totalChunkCount: 1, rangos: [[0, tamano - 1]]};
  }
  const chunkSize = TAM_TROZO;
  const totalChunkCount = Math.floor(tamano / chunkSize);
  const rangos = [];
  for (let i = 0; i < totalChunkCount; i++) {
    const inicio = i * chunkSize;
    const fin = i === totalChunkCount - 1 ? tamano - 1 : inicio + chunkSize - 1;
    rangos.push([inicio, fin]);
  }
  return {chunkSize, totalChunkCount, rangos};
}

// ============================================================================================
// Credenciales y autorización OAuth 2.0 (Desktop + PKCE)
// ============================================================================================
function leerCliente() {
  if (!existsSync(clientePath)) {
    salir(`Falta la credencial de TikTok: ${rel(clientePath)}\nLos pasos para crearla están en herramientas/subir-tiktok.md.`);
  }
  let d;
  try {
    d = JSON.parse(readFileSync(clientePath, 'utf8').replace(/^\uFEFF/, ''));
  } catch {
    salir(`${rel(clientePath)} no es un JSON válido. Revisa el formato en herramientas/subir-tiktok.md.`);
  }
  const client_key = d.client_key?.trim();
  const client_secret = d.client_secret?.trim();
  const redirect_uri = (d.redirect_uri ?? REDIRECT_DEFECTO).trim();
  if (!client_key || !client_secret) {
    salir(`${rel(clientePath)} necesita "client_key" y "client_secret". Ver herramientas/subir-tiktok.md.`);
  }
  let u;
  try {
    u = new URL(redirect_uri);
  } catch {
    salir(`redirect_uri inválida en ${rel(clientePath)}: "${redirect_uri}".`);
  }
  if (!['127.0.0.1', 'localhost'].includes(u.hostname) || !u.port) {
    salir(`redirect_uri debe usar 127.0.0.1 o localhost con puerto (ej. ${REDIRECT_DEFECTO}).`);
  }
  return {client_key, client_secret, redirect_uri, redirectUrl: u, open_id_esperado: d.open_id_esperado?.trim() || null};
}

function abrirNavegador(url) {
  try {
    const [cmd, cmdArgs] =
      process.platform === 'win32'
        ? ['rundll32', ['url.dll,FileProtocolHandler', url]]
        : [process.platform === 'darwin' ? 'open' : 'xdg-open', [url]];
    spawn(cmd, cmdArgs, {detached: true, stdio: 'ignore'}).unref();
  } catch {
    // Si no se pudo abrir, queda el enlace impreso en la terminal.
  }
}

async function leerJson(r) {
  const texto = await r.text();
  try {
    return texto ? JSON.parse(texto) : {};
  } catch {
    return {texto: texto.slice(0, 300)};
  }
}

class ErrorApi extends Error {
  constructor(estado, datos) {
    const e = datos?.error;
    const codigo = typeof e === 'string' ? e : (e?.code ?? '');
    const msg =
      typeof e === 'string'
        ? (datos.error_description ?? '')
        : (e?.message ?? datos?.message ?? JSON.stringify(datos).slice(0, 300));
    super(`${estado}${codigo ? ` ${codigo}` : ''}: ${msg}`);
    this.estado = estado;
    this.codigo = codigo;
  }
}

async function apiJson(metodo, url, accessToken, json) {
  const headers = {Authorization: `Bearer ${accessToken}`};
  let body;
  if (json !== undefined) {
    headers['Content-Type'] = 'application/json; charset=UTF-8';
    body = JSON.stringify(json);
  }
  const r = await fetch(url, {method: metodo, headers, body});
  const d = await leerJson(r);
  if (!r.ok || (d?.error?.code && d.error.code !== 'ok')) throw new ErrorApi(r.status, d);
  return d;
}

async function usuarioDe(accessToken) {
  const d = await apiJson('GET', `${API}/user/info/?fields=open_id,display_name`, accessToken);
  const u = d.data?.user;
  return u ? {open_id: u.open_id, nombre: u.display_name || '(sin nombre)'} : null;
}

function guardarToken(datos) {
  mkdirSync(credDir, {recursive: true});
  writeFileSync(tokenPath, JSON.stringify(datos, null, 2) + '\n', {mode: 0o600});
}

async function configurar() {
  const rl = createInterface({input: process.stdin, output: process.stdout});
  try {
    console.log('Configuración de TikTok Developers (Sandbox). Los datos solo se guardan en esta PC.\n');
    const client_key = (await rl.question('1) Pega tu Client key de Sandbox y da Enter: ')).trim();
    const client_secret = (await rl.question('2) Pega tu Client secret de Sandbox y da Enter: ')).trim();
    if (!client_key || !client_secret) salir('Faltó el Client key o el Client secret. No se guardó nada.');
    mkdirSync(credDir, {recursive: true});
    writeFileSync(
      clientePath,
      JSON.stringify({client_key, client_secret, redirect_uri: REDIRECT_DEFECTO}, null, 2) + '\n',
      {mode: 0o600},
    );
    console.log(`\nListo: guardado en ${rel(clientePath)} (no entra en git).`);
    console.log('Ahora corre: node subir-tiktok.mjs --autorizar');
  } finally {
    rl.close();
  }
}

async function autorizar() {
  const cliente = leerCliente();
  const {verificador, desafio} = generarPkce();
  const estado = randomBytes(16).toString('hex');
  const puerto = Number(cliente.redirectUrl.port);
  const host = cliente.redirectUrl.hostname;
  const rutaCallback = cliente.redirectUrl.pathname || '/';

  const codigo = await new Promise((resolve, reject) => {
    const servidor = createServer((req, res) => {
      const u = new URL(req.url ?? '/', `http://${host}:${puerto}`);
      if (u.pathname !== rutaCallback) {
        res.writeHead(404).end();
        return;
      }
      const error = u.searchParams.get('error');
      const desc = u.searchParams.get('error_description');
      const code = u.searchParams.get('code');
      const ok = !error && code && u.searchParams.get('state') === estado;
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(
        ok
          ? '<p style="font-family:sans-serif">Listo. Ya puedes cerrar esta pestaña y volver a la terminal.</p>'
          : '<p style="font-family:sans-serif">No se completó la autorización en TikTok. Vuelve a la terminal.</p>',
      );
      clearTimeout(limite);
      servidor.close();
      if (ok) resolve(code);
      else reject(new Error(error ? `TikTok respondió "${error}"${desc ? `: ${desc}` : ''}.` : 'La respuesta no coincide con el pedido (state distinto).'));
    });
    const limite = setTimeout(() => {
      servidor.close();
      reject(new Error('Pasaron 5 minutos sin completar la autorización.'));
    }, 5 * 60 * 1000);
    servidor.on('error', (e) => {
      clearTimeout(limite);
      reject(new Error(`No se pudo abrir el puerto ${puerto} en ${host}: ${e.message}`));
    });
    servidor.listen(puerto, host, () => {
      const url = new URL(AUTH_URL);
      url.search = new URLSearchParams({
        client_key: cliente.client_key,
        response_type: 'code',
        scope: ALCANCES.join(','),
        redirect_uri: cliente.redirect_uri,
        state: estado,
        code_challenge: desafio,
        code_challenge_method: 'S256',
      }).toString();
      console.log('Se abre el navegador para autorizar. Inicia sesión con la cuenta de TikTok de CURIOSOLOTE.');
      console.log('Si no se abre solo, copia este enlace en el navegador:\n');
      console.log(url.toString() + '\n');
      abrirNavegador(url.toString());
    });
  }).catch((e) => salir(`No se pudo autorizar: ${e.message}`));

  const r = await fetch(`${API}/oauth/token/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      client_key: cliente.client_key,
      client_secret: cliente.client_secret,
      code: codigo,
      grant_type: 'authorization_code',
      redirect_uri: cliente.redirect_uri,
      code_verifier: verificador,
    }),
  });
  const t = await leerJson(r);
  if (!r.ok || t.error) {
    salir(`TikTok no entregó la autorización: ${t.error ?? r.status} ${t.error_description ?? ''}`);
  }
  if (!t.access_token || !t.refresh_token) {
    salir('TikTok no devolvió access_token o refresh_token. Vuelve a correr --autorizar.');
  }
  const otorgados = String(t.scope ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const faltan = ALCANCES.filter((a) => !otorgados.includes(a));
  if (faltan.length) {
    salir(`Faltan permisos (se destildaron en TikTok o faltan en la app): ${faltan.join(', ')}.\nRevisa los productos Login Kit y Content Posting API y vuelve a correr --autorizar.`);
  }

  const usuario = await usuarioDe(t.access_token);
  if (cliente.open_id_esperado && usuario?.open_id !== cliente.open_id_esperado) {
    salir(`La cuenta autorizada (${usuario?.nombre}, ${usuario?.open_id}) no coincide con "open_id_esperado" en cliente.json.`);
  }

  guardarToken({
    open_id: usuario?.open_id ?? t.open_id ?? null,
    nombre: usuario?.nombre ?? null,
    access_token: t.access_token,
    vence: Date.now() + (Number(t.expires_in) || 86400) * 1000,
    refresh_token: t.refresh_token,
    refresh_vence: t.refresh_expires_in ? Date.now() + Number(t.refresh_expires_in) * 1000 : null,
    alcances: otorgados.join(','),
    autorizado: new Date().toISOString(),
  });
  console.log(`Autorizado: cuenta "${usuario?.nombre ?? '(desconocida)'}" (open_id: ${usuario?.open_id ?? t.open_id}).`);
  console.log(`La autorización quedó en ${rel(tokenPath)} (no entra en git).`);
}

let sesion = null;
async function obtenerAcceso() {
  if (sesion && Date.now() < sesion.vence - 60_000) return sesion;
  const cliente = leerCliente();
  if (!existsSync(tokenPath)) salir('Todavía no autorizaste el programa. Corre: node subir-tiktok.mjs --autorizar');
  const guardado = JSON.parse(readFileSync(tokenPath, 'utf8'));
  if (guardado.access_token && guardado.vence && Date.now() < guardado.vence - 60_000) {
    sesion = guardado;
    return sesion;
  }
  if (!guardado.refresh_token) salir('Falta refresh_token en token.json. Corre: node subir-tiktok.mjs --autorizar');

  const r = await fetch(`${API}/oauth/token/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      client_key: cliente.client_key,
      client_secret: cliente.client_secret,
      grant_type: 'refresh_token',
      refresh_token: guardado.refresh_token,
    }),
  });
  const t = await leerJson(r);
  if (!r.ok || t.error) {
    salir(
      `No se pudo renovar la autorización de TikTok (${t.error ?? r.status} ${t.error_description ?? ''}).\n` +
        'Corre: node subir-tiktok.mjs --autorizar',
    );
  }
  // TikTok puede rotar refresh_token al renovar: se guarda el nuevo si llega.
  const actualizado = {
    ...guardado,
    open_id: t.open_id ?? guardado.open_id,
    access_token: t.access_token,
    vence: Date.now() + (Number(t.expires_in) || 86400) * 1000,
    refresh_token: t.refresh_token ?? guardado.refresh_token,
    refresh_vence: t.refresh_expires_in ? Date.now() + Number(t.refresh_expires_in) * 1000 : guardado.refresh_vence,
    renovado: new Date().toISOString(),
  };
  guardarToken(actualizado);
  sesion = actualizado;
  return sesion;
}

// ============================================================================================
// Subida a Borradores (Inbox) y consulta de estado
// ============================================================================================
async function subirBorrador(accessToken, ruta, tamano) {
  const plan = planificarTrozos(tamano);
  const init = await apiJson('POST', `${API}/post/publish/inbox/video/init/`, accessToken, {
    source_info: {
      source: 'FILE_UPLOAD',
      video_size: tamano,
      chunk_size: plan.chunkSize,
      total_chunk_count: plan.totalChunkCount,
    },
  });
  const publishId = init.data?.publish_id;
  const uploadUrl = init.data?.upload_url;
  if (!publishId || !uploadUrl) throw new Error('TikTok no devolvió publish_id o upload_url.');

  const archivo = await open(ruta, 'r');
  try {
    let enviados = 0;
    for (let i = 0; i < plan.rangos.length; i++) {
      const [inicio, fin] = plan.rangos[i];
      const largo = fin - inicio + 1;
      const parte = Buffer.alloc(largo);
      await archivo.read(parte, 0, largo, inicio);

      let ultimoError = null;
      for (let intento = 0; intento < 4; intento++) {
        try {
          const r = await fetch(uploadUrl, {
            method: 'PUT',
            headers: {
              'Content-Type': 'video/mp4',
              'Content-Length': String(largo),
              'Content-Range': `bytes ${inicio}-${fin}/${tamano}`,
            },
            body: parte,
          });
          if (r.status === 200 || r.status === 201 || r.status === 206) {
            enviados += largo;
            process.stdout.write(
              `\r  Subiendo… ${Math.floor((enviados / tamano) * 100)} % (${mb(enviados)} de ${mb(tamano)} MB · bloque ${i + 1}/${plan.totalChunkCount})`,
            );
            ultimoError = null;
            break;
          }
          const d = await leerJson(r);
          if (r.status < 500 && r.status !== 429) throw new ErrorApi(r.status, d);
          ultimoError = new ErrorApi(r.status, d);
        } catch (e) {
          if (e instanceof ErrorApi && e.estado < 500 && e.estado !== 429) throw e;
          ultimoError = e;
        }
        const pausa = 2 ** (intento + 1);
        process.stdout.write(`\n  Reintentando bloque ${i + 1} en ${pausa} s…\n`);
        await esperar(pausa * 1000);
      }
      if (ultimoError) throw ultimoError;
    }
    process.stdout.write('\n');
  } finally {
    await archivo.close();
  }

  return publishId;
}

async function consultarEstado(accessToken, publishId) {
  const d = await apiJson('POST', `${API}/post/publish/status/fetch/`, accessToken, {publish_id: publishId});
  return {
    estado: d.data?.status ?? 'DESCONOCIDO',
    motivo: d.data?.fail_reason ?? null,
    subidos: d.data?.uploaded_bytes ?? null,
  };
}

// ============================================================================================
// Lectura del manifiesto (reutiliza episodios/<slug>/publicacion/subida-<vN>.json)
// ============================================================================================
function prepararShort(epDir, def) {
  const errores = [];
  const avisos = [];
  const ruta = (p) => join(epDir, p);
  const texto = (valor, campo) => {
    if (valor === undefined) return '';
    if (typeof valor === 'string') return valor;
    if (valor?.archivo) {
      const p = ruta(valor.archivo);
      if (!existsSync(p)) {
        errores.push(`${campo}: no existe ${rel(p)}`);
        return '';
      }
      return readFileSync(p, 'utf8').replace(/^\uFEFF/, '').trimEnd();
    }
    errores.push(`${campo}: formato no reconocido`);
    return '';
  };

  if (def.tipo !== 'short') {
    errores.push('Esta pieza no es un Short (tipo !== "short"). subir-tiktok.mjs solo sube Shorts verticales.');
  }

  const archivo = def.archivo ? ruta(def.archivo) : null;
  let tamano = 0;
  let aprobado = false;
  if (!archivo) errores.push('Falta "archivo" (el .mp4 exportado).');
  else if (!existsSync(archivo)) errores.push(`No existe el video: ${rel(archivo)}`);
  else {
    const s = statSync(archivo);
    tamano = s.size;
    if (!tamano) errores.push(`El video está vacío: ${rel(archivo)}`);
    if (tamano > MAX_VIDEO) errores.push(`El video pesa ${mb(tamano)} MB (máximo de TikTok: 4 GB).`);
    aprobado = (s.mode & 0o222) === 0;
    if (!aprobado) errores.push(`El Short no está aprobado: ${rel(archivo)} no está en solo lectura (attrib +R).`);
    if (extname(archivo).toLowerCase() !== '.mp4') avisos.push('El archivo no es .mp4.');
  }

  const titulo = texto(def.titulo, 'titulo').trim();
  const descripcion = texto(def.descripcion, 'descripcion').trim();
  const comentario = texto(def.comentario, 'comentario').trim();

  // Texto sugerido para pegar en TikTok (la API de Inbox/Borradores no acepta descripción automática).
  const partes = [titulo, descripcion].filter(Boolean);
  const textoTiktok = partes.join('\n\n').replace(/\s*#Shorts\b/gi, '').trim();
  if ([...textoTiktok].length > 2200) avisos.push(`El texto sugerido supera 2.200 caracteres (${[...textoTiktok].length}).`);

  return {archivo, tamano, aprobado, titulo, descripcion, comentario, textoTiktok, errores, avisos};
}

// ============================================================================================
// Programa principal (solo se ejecuta si se invoca directamente)
// ============================================================================================
const esPrincipal = process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === process.argv[1].toLowerCase();

if (esPrincipal) {
  const posicionales = [];
  const opciones = {};
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith('--')) opciones[arg.slice(2)] = true;
    else posicionales.push(arg);
  }
  for (const k of Object.keys(opciones)) {
    if (!['configurar', 'autorizar', 'verificar', 'simular', 'estado', 'repetir'].includes(k)) salir(`Opción desconocida: --${k}`);
  }

  if (opciones.configurar) {
    await configurar();
    process.exit(0);
  }
  if (opciones.autorizar) {
    await autorizar();
    process.exit(0);
  }
  if (opciones.verificar) {
    const s = await obtenerAcceso();
    const u = await usuarioDe(s.access_token);
    console.log(`Autorización vigente: cuenta "${u?.nombre ?? '(desconocida)'}" (open_id: ${u?.open_id ?? s.open_id}). No se subió nada.`);
    process.exit(0);
  }

  const [slug, version, pieza] = posicionales;
  if (!slug || !/^v\d+$/.test(version ?? '')) {
    salir(
      'Uso:\n' +
        '  node subir-tiktok.mjs --autorizar\n' +
        '  node subir-tiktok.mjs --verificar\n' +
        '  node subir-tiktok.mjs <NNN-slug> <vN> [<pieza> [--simular] [--estado] [--repetir]]',
    );
  }

  const epDir = join(raiz, 'episodios', slug);
  const manifiestoPath = join(epDir, 'publicacion', `subida-${version}.json`);
  const registroPath = join(epDir, 'publicacion', `subidas-tiktok-${version}.json`);
  if (!existsSync(manifiestoPath)) salir(`No existe ${rel(manifiestoPath)}.`);
  const manifiesto = JSON.parse(readFileSync(manifiestoPath, 'utf8'));
  const piezas = manifiesto.piezas ?? {};
  const registro = existsSync(registroPath) ? JSON.parse(readFileSync(registroPath, 'utf8')) : {};
  const guardarRegistro = () => writeFileSync(registroPath, JSON.stringify(registro, null, 2) + '\n');
  const linea = (k, v) => console.log(`  ${k.padEnd(13)} ${v}`);
  const recuadro = (t) => console.log(t.split('\n').map((l) => `      │ ${l}`).join('\n'));

  if (!pieza) {
    console.log(`Shorts de ${slug} ${version} para TikTok (${rel(manifiestoPath)}):\n`);
    const shorts = Object.entries(piezas).filter(([, def]) => def.tipo === 'short');
    if (!shorts.length) {
      console.log('  (No hay Shorts en este manifiesto.)');
      process.exit(0);
    }
    for (const [nombre, def] of shorts) {
      const p = prepararShort(epDir, def);
      const r = registro[nombre];
      const estado = r
        ? `enviado el ${r.subido.slice(0, 10)} · estado: ${r.estado} (publish_id: ${r.publish_id})`
        : p.errores.length
          ? `${p.aprobado ? 'aprobado' : 'sin aprobar'}; ${p.errores.length} problema(s): corre --simular`
          : 'listo para subir a Borradores';
      console.log(`  ${nombre.padEnd(10)} "${p.titulo}" · ${estado}`);
    }
    process.exit(0);
  }

  const def = piezas[pieza];
  if (!def) salir(`No hay una pieza "${pieza}" en ${rel(manifiestoPath)}. Piezas: ${Object.keys(piezas).join(', ') || '(ninguna)'}`);

  if (opciones.estado) {
    const r = registro[pieza];
    if (!r?.publish_id) salir(`"${pieza}" todavía no se subió a TikTok (no figura en ${rel(registroPath)}).`);
    const s = await obtenerAcceso();
    const res = await consultarEstado(s.access_token, r.publish_id);
    r.estado = res.estado;
    if (res.motivo) r.motivo = res.motivo;
    r.consultado = new Date().toISOString();
    guardarRegistro();
    console.log(`Estado en TikTok · ${slug} ${version} · ${pieza}:`);
    linea('publish_id', r.publish_id);
    linea('Estado', res.estado + (res.motivo ? ` (${res.motivo})` : ''));
    process.exit(0);
  }

  const p = prepararShort(epDir, def);
  const plan = p.tamano > 0 && p.tamano <= MAX_VIDEO ? planificarTrozos(p.tamano) : null;

  console.log(`\n${opciones.simular ? 'SIMULACIÓN TIKTOK (no se conecta ni sube nada)' : 'SUBIDA A TIKTOK (Borradores / Inbox)'} · ${slug} ${version} · ${pieza}\n`);
  linea('Archivo', p.archivo ? `${rel(p.archivo)} (${mb(p.tamano)} MB)${p.aprobado ? ', aprobado' : ''}` : '—');
  if (plan) linea('Bloques', `${plan.totalChunkCount} bloque(s) de hasta ${mb(plan.chunkSize)} MB`);
  linea('Destino', 'Bandeja de Borradores (Inbox) en TikTok — no se publica solo');
  if (registro[pieza]) linea('Ya enviado', `${registro[pieza].subido.slice(0, 10)} · ${registro[pieza].estado}${opciones.repetir ? ' (se envía otra vez: --repetir)' : ''}`);
  console.log('\n  Texto listo para pegar en TikTok al publicar:');
  recuadro(p.textoTiktok || '(vacío)');
  if (p.comentario) {
    console.log('\n  Pregunta sugerida para primer comentario:');
    recuadro(p.comentario);
  }
  for (const a of p.avisos) console.log(`\n  Aviso: ${a}`);
  for (const e of p.errores) console.log(`\n  PROBLEMA: ${e}`);
  console.log('');

  if (registro[pieza] && !opciones.repetir) {
    p.errores.push('ya subido');
    console.log(`"${pieza}" ya se envió a TikTok. Para enviarlo otra vez: --repetir`);
  }
  if (opciones.simular) {
    console.log(p.errores.length ? 'Simulación: hay problemas que impedirían la subida.' : 'Simulación: todo listo. No se subió nada.');
    process.exit(p.errores.length ? 1 : 0);
  }
  if (p.errores.length) salir('No se subió nada.');

  // --- Subida real ---
  const s = await obtenerAcceso();
  const usuario = await usuarioDe(s.access_token);
  const cliente = leerCliente();
  if (cliente.open_id_esperado && usuario?.open_id !== cliente.open_id_esperado) {
    salir(`La cuenta autorizada (${usuario?.nombre}) no coincide con "open_id_esperado".`);
  }
  if (s.open_id && usuario?.open_id && s.open_id !== usuario.open_id) {
    salir('La sesión no corresponde a la cuenta autorizada originalmente. Vuelve a correr --autorizar.');
  }
  console.log(`Cuenta TikTok: ${usuario?.nombre ?? '(desconocida)'} (${usuario?.open_id ?? s.open_id})`);

  let publishId;
  try {
    publishId = await subirBorrador(s.access_token, p.archivo, p.tamano);
  } catch (e) {
    let extra = '';
    if (e.codigo === 'spam_risk_too_many_pending_share') {
      extra = '\nTikTok permite hasta 5 borradores pendientes cada 24 horas. Revisa/publica alguno en la app antes de mandar más.';
    } else if (e.codigo === 'scope_not_authorized') {
      extra = '\nFalta el permiso video.upload en tu app o sesión. Revisa TikTok Developers y corre --autorizar.';
    }
    salir(`\nNo se pudo subir el Short a TikTok: ${e.message}${extra}`);
  }

  // Espera breve para confirmar que TikTok recibió y procesó el borrador (máx. ~20 s).
  let estado = {estado: 'PROCESSING_UPLOAD', motivo: null};
  for (let i = 0; i < 6; i++) {
    await esperar(3000);
    try {
      estado = await consultarEstado(s.access_token, publishId);
      if (['SEND_TO_USER_INBOX', 'PUBLISH_COMPLETE', 'FAILED'].includes(estado.estado)) break;
    } catch {
      break;
    }
  }

  const anterior = registro[pieza];
  registro[pieza] = {
    publish_id: publishId,
    subido: new Date().toISOString(),
    archivo: rel(p.archivo),
    titulo: p.titulo,
    estado: estado.estado,
    ...(estado.motivo ? {motivo: estado.motivo} : {}),
    textoTiktok: p.textoTiktok,
    ...(anterior ? {anteriores: [...(anterior.anteriores ?? []), {publish_id: anterior.publish_id, subido: anterior.subido, estado: anterior.estado}]} : {}),
  };
  guardarRegistro();

  console.log(`\nEnviado a TikTok (publish_id: ${publishId}) · estado: ${estado.estado}${estado.motivo ? ` (${estado.motivo})` : ''}`);
  console.log(`Registro: ${rel(registroPath)}`);
  if (estado.estado === 'FAILED') {
    salir(`TikTok rechazó el video: ${estado.motivo ?? 'sin motivo informado'}.`);
  }
  console.log('\nSiguiente paso en la app de TikTok:');
  console.log('  1. Abre las notificaciones (Bandeja de entrada) de tu cuenta de TikTok.');
  console.log('  2. Toca la notificación de "Tu video está listo" para abrirlo en el editor.');
  console.log('  3. Pega el texto de arriba y publícalo o guárdalo en borradores.');
}
