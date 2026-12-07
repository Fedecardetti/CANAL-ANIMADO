// Sube a YouTube las piezas APROBADAS de un episodio (video largo y Shorts) con la API oficial.
// NO PUBLICA NADA: cada video sube como Privado. Solo con --programar queda programado para hacerse
// público en la fecha que se indique. Subir lo pide el usuario; publicar lo decide él (CLAUDE.md, regla 6).
//
//   node subir.mjs --autorizar                                   # una vez: autoriza la cuenta de Curiosolote
//   node subir.mjs --verificar                                   # prueba que la autorización siga vigente
//   node subir.mjs <NNN-slug> <vN>                               # lista las piezas y si ya se subieron
//   node subir.mjs <NNN-slug> <vN> <pieza> --simular             # revisa todo sin conectarse ni subir nada
//   node subir.mjs <NNN-slug> <vN> <pieza>                       # sube como Privado
//   node subir.mjs <NNN-slug> <vN> <pieza> --programar "2026-12-12 18:00"   # sube y programa (hora de esta PC)
//   node subir.mjs <NNN-slug> <vN> <pieza> --repetir             # sube otra vez algo que ya figura subido
//
// Lee:      episodios/<slug>/publicacion/subida-<vN>.json    qué subir y con qué textos (plantilla: plantillas/subida.json)
//           herramientas/credenciales-youtube/cliente.json    credencial de Google Cloud (la crea el usuario)
// Escribe:  herramientas/credenciales-youtube/token.json      autorización guardada
//           episodios/<slug>/publicacion/subidas-<vN>.json   registro: ID y enlace de cada pieza subida
//
// La carpeta credenciales-youtube/ no entra en git y nadie la lee ni la muestra (ver herramientas/subir-youtube.md).
// Solo sube videos aprobados: el .mp4 tiene que estar en solo lectura (attrib +R), como se hace al aprobar.
import {createHash, randomBytes} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {open} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, join, relative} from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const CANAL_ID = 'UCJQUnu0V1hmCYEnJdISzSvw'; // Curiosolote: el programa se niega a subir a cualquier otro canal
const IDIOMA = 'es-419'; // Español (Latinoamérica)
const CATEGORIA = '28'; // Ciencia y tecnología
const ALCANCES = ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.force-ssl'];
const API = 'https://www.googleapis.com/youtube/v3';
const SUBIDAS = 'https://www.googleapis.com/upload/youtube/v3';
const TROZO = 8 * 1024 * 1024; // la subida va en partes de 8 MB (múltiplo de 256 KB, como pide YouTube)

const raiz = fileURLToPath(new URL('../', import.meta.url));
const credDir = join(raiz, 'herramientas', 'credenciales-youtube');
const clientePath = join(credDir, 'cliente.json');
const tokenPath = join(credDir, 'token.json');
const rel = (p) => relative(raiz, p).replaceAll('\\', '/');

function salir(mensaje) {
  console.error(mensaje);
  process.exit(1);
}

// --- Argumentos ---
const posicionales = [];
const opciones = {};
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--programar') opciones.programar = args[++i];
  else if (args[i].startsWith('--')) opciones[args[i].slice(2)] = true;
  else posicionales.push(args[i]);
}
for (const k of Object.keys(opciones)) {
  if (!['autorizar', 'verificar', 'simular', 'programar', 'repetir'].includes(k)) salir(`Opción desconocida: --${k}`);
}
if (opciones.programar === undefined && 'programar' in opciones) salir('Falta la fecha: --programar "AAAA-MM-DD HH:MM"');

// ============================================================================================
// Autorización (OAuth de Google para aplicaciones de escritorio, con PKCE y redirección local)
// ============================================================================================
const base64url = (buf) => buf.toString('base64url');

function leerCliente() {
  if (!existsSync(clientePath)) {
    salir(`Falta la credencial de Google Cloud: ${rel(clientePath)}\nLos pasos para crearla están en herramientas/subir-youtube.md.`);
  }
  let datos;
  try {
    datos = JSON.parse(readFileSync(clientePath, 'utf8'));
  } catch {
    salir(`${rel(clientePath)} no es un JSON válido. Vuelve a descargarlo desde Google Cloud.`);
  }
  const c = datos.installed;
  if (!c?.client_id || !c?.client_secret) {
    salir(`${rel(clientePath)} no es una credencial de tipo "App de escritorio". Ver herramientas/subir-youtube.md.`);
  }
  return c;
}

function abrirNavegador(url) {
  try {
    const [cmd, cmdArgs] =
      process.platform === 'win32' ? ['rundll32', ['url.dll,FileProtocolHandler', url]] : [process.platform === 'darwin' ? 'open' : 'xdg-open', [url]];
    spawn(cmd, cmdArgs, {detached: true, stdio: 'ignore'}).unref();
  } catch {
    // Si no se pudo abrir, queda el enlace impreso en la terminal.
  }
}

async function canalDe(accessToken) {
  const r = await fetch(`${API}/channels?part=snippet&mine=true`, {headers: {Authorization: `Bearer ${accessToken}`}});
  const d = await leerJson(r);
  if (!r.ok) throw new ErrorApi(r.status, d);
  const c = d.items?.[0];
  return c ? {id: c.id, nombre: c.snippet?.title} : null;
}

async function autorizar() {
  const cliente = leerCliente();
  const verificador = base64url(randomBytes(48));
  const desafio = base64url(createHash('sha256').update(verificador).digest());
  const estado = base64url(randomBytes(16));

  const {codigo, redireccion} = await new Promise((resolve, reject) => {
    let puerto = 0;
    const servidor = createServer((req, res) => {
      const u = new URL(req.url ?? '/', 'http://127.0.0.1');
      if (u.pathname !== '/') {
        res.writeHead(404).end();
        return;
      }
      const error = u.searchParams.get('error');
      const code = u.searchParams.get('code');
      const ok = !error && code && u.searchParams.get('state') === estado;
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(
        ok
          ? '<p style="font-family:sans-serif">Listo. Ya puedes cerrar esta pestaña y volver a la terminal.</p>'
          : '<p style="font-family:sans-serif">No se completó la autorización. Vuelve a la terminal.</p>',
      );
      clearTimeout(limite);
      servidor.close();
      if (ok) resolve({codigo: code, redireccion: `http://127.0.0.1:${puerto}`});
      else reject(new Error(error ? `Google respondió "${error}".` : 'La respuesta no coincide con el pedido (state distinto).'));
    });
    const limite = setTimeout(() => {
      servidor.close();
      reject(new Error('Pasaron 5 minutos sin completar la autorización.'));
    }, 5 * 60 * 1000);
    servidor.listen(0, '127.0.0.1', () => {
      puerto = servidor.address().port;
      const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      url.search = new URLSearchParams({
        client_id: cliente.client_id,
        redirect_uri: `http://127.0.0.1:${puerto}`,
        response_type: 'code',
        scope: ALCANCES.join(' '),
        access_type: 'offline',
        prompt: 'consent',
        code_challenge: desafio,
        code_challenge_method: 'S256',
        state: estado,
      }).toString();
      console.log('Se abre el navegador para autorizar. Elige la cuenta de Google de CURIOSOLOTE (no la personal).');
      console.log('Si no se abre solo, copia este enlace en el navegador:\n');
      console.log(url.toString() + '\n');
      abrirNavegador(url.toString());
    });
  }).catch((e) => salir(`No se pudo autorizar: ${e.message}`));

  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      code: codigo,
      client_id: cliente.client_id,
      client_secret: cliente.client_secret,
      redirect_uri: redireccion,
      grant_type: 'authorization_code',
      code_verifier: verificador,
    }),
  });
  const t = await leerJson(r);
  if (!r.ok) salir(`Google no entregó la autorización: ${t.error ?? r.status} ${t.error_description ?? ''}`);
  if (!t.refresh_token) salir('Google no entregó el permiso para renovar la autorización. Vuelve a correr --autorizar.');
  const faltan = ALCANCES.filter((a) => !(t.scope ?? '').split(' ').includes(a));
  if (faltan.length) {
    salir(`Faltan permisos (se destildaron en la pantalla de Google): ${faltan.join(', ')}.\nVuelve a correr --autorizar y deja marcadas todas las casillas.`);
  }

  const canal = await canalDe(t.access_token);
  if (canal?.id !== CANAL_ID) {
    // Se autorizó otra cuenta: se revoca y no se guarda nada.
    await fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(t.refresh_token)}`, {method: 'POST'}).catch(() => {});
    salir(
      `La cuenta autorizada ${canal ? `es la del canal "${canal.nombre}" (${canal.id})` : 'no tiene canal de YouTube'}.\n` +
        'Este programa solo sube a Curiosolote. Vuelve a correr --autorizar y elige la cuenta de Curiosolote.',
    );
  }
  mkdirSync(credDir, {recursive: true});
  writeFileSync(
    tokenPath,
    JSON.stringify({refresh_token: t.refresh_token, alcances: t.scope, canal: canal.id, autorizado: new Date().toISOString()}, null, 2),
    {mode: 0o600},
  );
  console.log(`Autorizado: canal "${canal.nombre}" (${canal.id}). La autorización quedó en ${rel(tokenPath)} (no entra en git).`);
}

// --- Acceso a la API con la autorización guardada ---
let acceso = null;
async function token() {
  if (acceso && Date.now() < acceso.vence - 60_000) return acceso.token;
  const cliente = leerCliente();
  if (!existsSync(tokenPath)) salir('Todavía no autorizaste el programa. Corre: node subir.mjs --autorizar');
  const {refresh_token} = JSON.parse(readFileSync(tokenPath, 'utf8'));
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({grant_type: 'refresh_token', refresh_token, client_id: cliente.client_id, client_secret: cliente.client_secret}),
  });
  const t = await leerJson(r);
  if (!r.ok) {
    if (t.error === 'invalid_grant') {
      salir(
        'La autorización venció o fue revocada (si la credencial está en "modo de prueba", Google la vence a los 7 días).\n' +
          'Corre: node subir.mjs --autorizar',
      );
    }
    salir(`No se pudo renovar la autorización: ${t.error ?? r.status} ${t.error_description ?? ''}`);
  }
  acceso = {token: t.access_token, vence: Date.now() + t.expires_in * 1000};
  return acceso.token;
}

class ErrorApi extends Error {
  constructor(estado, datos) {
    const e = datos?.error;
    const motivo = e?.errors?.[0]?.reason ?? e?.status ?? '';
    super(`${estado} ${motivo}: ${e?.message ?? JSON.stringify(datos).slice(0, 300)}`);
    this.estado = estado;
    this.motivo = motivo;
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

async function api(metodo, url, {json, cuerpo, tipo} = {}) {
  const headers = {Authorization: `Bearer ${await token()}`};
  let body;
  if (json !== undefined) {
    headers['Content-Type'] = 'application/json; charset=UTF-8';
    body = JSON.stringify(json);
  } else if (cuerpo !== undefined) {
    headers['Content-Type'] = tipo;
    body = cuerpo;
  }
  const r = await fetch(url, {method: metodo, headers, body});
  const datos = await leerJson(r);
  if (!r.ok) throw new ErrorApi(r.status, datos);
  return datos;
}

// ============================================================================================
// Subida reanudable del video (en partes; si se corta la conexión, sigue desde donde quedó)
// ============================================================================================
const esperar = (ms) => new Promise((res) => setTimeout(res, ms));
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);

function siguienteByte(r) {
  const m = (r.headers.get('range') ?? '').match(/bytes=0-(\d+)/);
  return m ? Number(m[1]) + 1 : 0;
}

async function subirVideo(ruta, tamano, metadatos) {
  const inicio = await fetch(`${SUBIDAS}/videos?uploadType=resumable&part=snippet,status&notifySubscribers=true`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Type': 'video/mp4',
      'X-Upload-Content-Length': String(tamano),
    },
    body: JSON.stringify(metadatos),
  });
  if (!inicio.ok) throw new ErrorApi(inicio.status, await leerJson(inicio));
  const sesion = inicio.headers.get('location');
  if (!sesion) throw new Error('YouTube no devolvió la dirección de subida.');

  const consultar = async () => {
    const r = await fetch(sesion, {
      method: 'PUT',
      redirect: 'manual',
      headers: {Authorization: `Bearer ${await token()}`, 'Content-Range': `bytes */${tamano}`},
      body: '',
    });
    if (r.status === 200 || r.status === 201) return {video: await r.json()};
    if (r.status === 308) return {desde: siguienteByte(r)};
    throw new ErrorApi(r.status, await leerJson(r));
  };

  const archivo = await open(ruta, 'r');
  try {
    let desde = 0;
    let fallos = 0;
    for (;;) {
      const hasta = Math.min(desde + TROZO, tamano) - 1;
      let r = null;
      try {
        const parte = Buffer.alloc(hasta - desde + 1);
        await archivo.read(parte, 0, parte.length, desde);
        r = await fetch(sesion, {
          method: 'PUT',
          redirect: 'manual',
          headers: {Authorization: `Bearer ${await token()}`, 'Content-Range': `bytes ${desde}-${hasta}/${tamano}`},
          body: parte,
        });
      } catch {
        r = null; // corte de red: se reintenta abajo
      }
      if (r && (r.status === 200 || r.status === 201)) {
        process.stdout.write(`\r  Subiendo… 100 % (${mb(tamano)} de ${mb(tamano)} MB)\n`);
        return await r.json();
      }
      if (r && r.status === 308) {
        desde = siguienteByte(r);
        fallos = 0;
        process.stdout.write(`\r  Subiendo… ${Math.floor((desde / tamano) * 100)} % (${mb(desde)} de ${mb(tamano)} MB)`);
        continue;
      }
      if (r && r.status < 500 && r.status !== 429) throw new ErrorApi(r.status, await leerJson(r));
      // Error de red o del servidor: esperar, preguntar dónde quedó y seguir desde ahí.
      if (++fallos > 6) throw new Error('La subida falló seis veces seguidas. Revisa la conexión y vuelve a correr el comando.');
      const pausa = 2 ** fallos;
      process.stdout.write(`\n  Se cortó la subida (${r ? `error ${r.status}` : 'sin conexión'}); reintento en ${pausa} s…\n`);
      await esperar(pausa * 1000);
      try {
        const e = await consultar();
        if (e.video) return e.video;
        desde = e.desde;
      } catch (e) {
        if (e instanceof ErrorApi && e.estado < 500) throw e;
      }
    }
  } finally {
    await archivo.close();
  }
}

async function ponerPortada(videoId, ruta) {
  const tipo = extname(ruta).toLowerCase() === '.png' ? 'image/png' : 'image/jpeg';
  await api('POST', `${SUBIDAS}/thumbnails/set?videoId=${videoId}&uploadType=media`, {cuerpo: readFileSync(ruta), tipo});
}

async function ponerSubtitulos(videoId, ruta) {
  const limite = `curiosolote-${randomBytes(8).toString('hex')}`;
  const meta = JSON.stringify({snippet: {videoId, language: IDIOMA, name: 'Español', isDraft: false}});
  const cuerpo = Buffer.concat([
    Buffer.from(`--${limite}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${limite}\r\nContent-Type: application/octet-stream\r\n\r\n`),
    readFileSync(ruta),
    Buffer.from(`\r\n--${limite}--`),
  ]);
  await api('POST', `${SUBIDAS}/captions?uploadType=multipart&part=snippet`, {cuerpo, tipo: `multipart/related; boundary=${limite}`});
}

// Busca la lista por su título exacto; si no existe la crea PRIVADA (el programa no hace público nada).
async function agregarALista(videoId, titulo) {
  let id = null;
  let creada = false;
  let pagina;
  do {
    const u = new URL(`${API}/playlists`);
    u.search = new URLSearchParams({part: 'snippet', mine: 'true', maxResults: '50', ...(pagina ? {pageToken: pagina} : {})}).toString();
    const d = await api('GET', u);
    id = d.items?.find((l) => l.snippet?.title === titulo)?.id ?? null;
    pagina = d.nextPageToken;
  } while (!id && pagina);
  if (!id) {
    const nueva = await api('POST', `${API}/playlists?part=snippet,status`, {
      json: {snippet: {title: titulo, defaultLanguage: IDIOMA}, status: {privacyStatus: 'private'}},
    });
    id = nueva.id;
    creada = true;
  }
  await api('POST', `${API}/playlistItems?part=snippet`, {json: {snippet: {playlistId: id, resourceId: {kind: 'youtube#video', videoId}}}});
  return {id, creada};
}

// ============================================================================================
// Lectura y revisión de lo que se va a subir
// ============================================================================================
const CAMPOS = ['tipo', 'archivo', 'titulo', 'descripcion', 'etiquetas', 'portada', 'subtitulos', 'listas'];

function prepararPieza(epDir, def) {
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
      return readFileSync(p, 'utf8').replace(/^﻿/, '').trimEnd();
    }
    errores.push(`${campo}: tiene que ser un texto o {"archivo": "…"}`);
    return '';
  };

  for (const k of Object.keys(def)) if (!CAMPOS.includes(k)) avisos.push(`Campo desconocido "${k}" (se ignora). Campos válidos: ${CAMPOS.join(', ')}.`);

  // Video
  const archivo = def.archivo ? ruta(def.archivo) : null;
  let tamano = 0;
  let aprobado = false;
  if (!archivo) errores.push('Falta "archivo" (el .mp4 exportado).');
  else if (!existsSync(archivo)) errores.push(`No existe el video: ${rel(archivo)}`);
  else {
    const s = statSync(archivo);
    tamano = s.size;
    if (!tamano) errores.push(`El video está vacío: ${rel(archivo)}`);
    aprobado = (s.mode & 0o222) === 0; // solo lectura = aprobado y protegido (CLAUDE.md, "Versiones y aprobación")
    if (!aprobado) errores.push(`El video no está aprobado: ${rel(archivo)} no está en solo lectura. Al aprobarlo se protege con attrib +R.`);
    if (extname(archivo).toLowerCase() !== '.mp4') avisos.push('El video no es .mp4.');
  }

  // Título y descripción (límites de YouTube)
  const titulo = texto(def.titulo, 'titulo').trim();
  if (!titulo) errores.push('Falta el título.');
  if ([...titulo].length > 100) errores.push(`El título tiene ${[...titulo].length} caracteres (máximo 100).`);
  const descripcion = texto(def.descripcion, 'descripcion');
  if (!descripcion) avisos.push('La descripción está vacía.');
  if (Buffer.byteLength(descripcion, 'utf8') > 5000) errores.push(`La descripción ocupa ${Buffer.byteLength(descripcion, 'utf8')} bytes (máximo 5000).`);
  for (const [campo, valor] of [['El título', titulo], ['La descripción', descripcion]]) {
    if (/[<>]/.test(valor)) errores.push(`${campo} tiene "<" o ">", que YouTube no acepta.`);
  }
  if (!/#Curiosolote\b/.test(descripcion)) avisos.push('La descripción no tiene #Curiosolote (regla de hashtags de canal/youtube/canal-youtube-v2.md).');

  // Etiquetas: YouTube cuenta las comas y las comillas que agrega a las etiquetas con espacios (máximo 500)
  let etiquetas = def.etiquetas === undefined ? [] : Array.isArray(def.etiquetas) ? def.etiquetas : texto(def.etiquetas, 'etiquetas').split(',');
  etiquetas = etiquetas.map((e) => String(e).trim()).filter(Boolean);
  const largoEtiquetas = etiquetas.reduce((n, e) => n + [...e].length + (e.includes(' ') ? 2 : 0), 0) + Math.max(0, etiquetas.length - 1);
  if (largoEtiquetas > 500) errores.push(`Las etiquetas suman ${largoEtiquetas} caracteres (máximo 500).`);

  // Portada: PNG o JPG de menos de 2 MB, idealmente 1280 × 720
  let portada = null;
  if (def.portada) {
    portada = ruta(def.portada);
    if (!existsSync(portada)) errores.push(`No existe la portada: ${rel(portada)}`);
    else {
      const b = readFileSync(portada);
      const ext = extname(portada).toLowerCase();
      if (!['.png', '.jpg', '.jpeg'].includes(ext)) errores.push('La portada tiene que ser PNG o JPG.');
      if (b.length > 2 * 1024 * 1024) errores.push(`La portada pesa ${mb(b.length)} MB (máximo 2 MB).`);
      if (ext === '.png' && b.toString('latin1', 1, 4) === 'PNG') {
        const ancho = b.readUInt32BE(16);
        const alto = b.readUInt32BE(20);
        if (ancho < 640 || Math.abs(ancho / alto - 16 / 9) > 0.01) avisos.push(`La portada mide ${ancho} × ${alto}; YouTube recomienda 1280 × 720.`);
      }
    }
    if (def.tipo === 'short') avisos.push('Los Shorts no usan portada personalizada desde la API; se ignora.');
  }

  // Subtítulos
  let subtitulos = null;
  if (def.subtitulos) {
    subtitulos = ruta(def.subtitulos);
    if (!existsSync(subtitulos)) errores.push(`No existen los subtítulos: ${rel(subtitulos)}`);
    else if (extname(subtitulos).toLowerCase() !== '.srt') avisos.push('Los subtítulos no son .srt.');
  }

  const listas = (def.listas ?? []).map((l) => String(l).trim()).filter(Boolean);
  return {
    tipo: def.tipo === 'short' ? 'short' : 'video',
    archivo,
    tamano,
    aprobado,
    titulo,
    descripcion,
    etiquetas,
    portada: def.tipo === 'short' ? null : portada,
    subtitulos,
    listas,
    errores,
    avisos,
  };
}

function leerFecha(texto) {
  const m = texto.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/);
  if (!m) salir(`Fecha inválida: "${texto}". Formato: --programar "AAAA-MM-DD HH:MM" (hora de esta computadora).`);
  const [, a, mes, d, h, min] = m.map(Number);
  const fecha = new Date(a, mes - 1, d, h, min); // hora local de la computadora
  if (fecha.getFullYear() !== a || fecha.getMonth() !== mes - 1 || fecha.getDate() !== d) salir(`Esa fecha no existe: "${texto}".`);
  if (fecha.getTime() < Date.now() + 15 * 60 * 1000) salir('La fecha de publicación tiene que ser al menos 15 minutos en el futuro.');
  return fecha;
}

// ============================================================================================
// Programa principal
// ============================================================================================
if (opciones.autorizar) {
  await autorizar();
  process.exit(0);
}
if (opciones.verificar) {
  // Prueba la autorización guardada sin subir nada: renueva el acceso y pregunta a qué canal corresponde.
  const canal = await canalDe(await token());
  if (canal?.id !== CANAL_ID) salir(`La autorización guardada es de otro canal (${canal?.nombre ?? 'sin canal'}). Corre: node subir.mjs --autorizar`);
  console.log(`Autorización vigente: canal "${canal.nombre}" (${canal.id}). No se subió nada.`);
  process.exit(0);
}

const [slug, version, pieza] = posicionales;
if (!slug || !/^v\d+$/.test(version ?? '')) {
  salir(
    'Uso:\n' +
      '  node subir.mjs --autorizar\n' +
      '  node subir.mjs <NNN-slug> <vN> [<pieza> [--simular] [--programar "AAAA-MM-DD HH:MM"] [--repetir]]',
  );
}
const epDir = join(raiz, 'episodios', slug);
const manifiestoPath = join(epDir, 'publicacion', `subida-${version}.json`);
const registroPath = join(epDir, 'publicacion', `subidas-${version}.json`);
if (!existsSync(manifiestoPath)) salir(`No existe ${rel(manifiestoPath)}. Copia plantillas/subida.json ahí y complétalo.`);
const manifiesto = JSON.parse(readFileSync(manifiestoPath, 'utf8'));
const piezas = manifiesto.piezas ?? {};
const registro = existsSync(registroPath) ? JSON.parse(readFileSync(registroPath, 'utf8')) : {};
const guardarRegistro = () => writeFileSync(registroPath, JSON.stringify(registro, null, 2) + '\n');

if (!pieza) {
  console.log(`Piezas de ${slug} ${version} (${rel(manifiestoPath)}):\n`);
  for (const [nombre, def] of Object.entries(piezas)) {
    const p = prepararPieza(epDir, def);
    const estado = registro[nombre]
      ? `subido el ${registro[nombre].subido.slice(0, 10)} → ${registro[nombre].enlace}`
      : p.errores.length
        ? `${p.aprobado ? 'aprobado' : 'sin aprobar'}; ${p.errores.length} problema(s): corre --simular`
        : 'listo para subir';
    console.log(`  ${nombre.padEnd(10)} ${p.tipo.padEnd(6)} "${p.titulo}" · ${estado}`);
  }
  process.exit(0);
}

const def = piezas[pieza];
if (!def) salir(`No hay una pieza "${pieza}" en ${rel(manifiestoPath)}. Piezas: ${Object.keys(piezas).join(', ') || '(ninguna)'}`);
const p = prepararPieza(epDir, def);
const fecha = opciones.programar ? leerFecha(opciones.programar) : null;

// --- Resumen ---
const linea = (k, v) => console.log(`  ${k.padEnd(12)} ${v}`);
const corto = (s, n) => ([...s].length > n ? `${[...s].slice(0, n).join('')}…` : s);
console.log(`\n${opciones.simular ? 'SIMULACIÓN (no se conecta ni sube nada)' : 'SUBIDA'} · ${slug} ${version} · ${pieza}\n`);
linea('Archivo', p.archivo ? `${rel(p.archivo)} (${mb(p.tamano)} MB)${p.aprobado ? ', aprobado' : ''}` : '—');
linea('Título', p.titulo || '—');
linea('Descripción', `${[...p.descripcion].length} caracteres · empieza: "${corto(p.descripcion.split('\n')[0], 70)}"`);
linea('Etiquetas', p.etiquetas.length ? `${p.etiquetas.length}: ${corto(p.etiquetas.join(', '), 90)}` : '—');
linea('Portada', p.portada ? rel(p.portada) : '—');
linea('Subtítulos', p.subtitulos ? `${rel(p.subtitulos)} (${IDIOMA})` : '—');
linea('Listas', p.listas.length ? p.listas.join(' · ') : '—');
linea('Privacidad', fecha ? `Privado; se hace público el ${fecha.toLocaleString('es', {dateStyle: 'full', timeStyle: 'short'})} (hora de esta PC)` : 'Privado (lo publica el usuario en Studio)');
linea('Ajustes', 'Ciencia y tecnología · Español (Latinoamérica) · no es para niños · contenido sintético: sí');
if (registro[pieza]) linea('Ya subido', `${registro[pieza].subido.slice(0, 10)} → ${registro[pieza].enlace}${opciones.repetir ? ' (se sube otra vez: --repetir)' : ''}`);
for (const a of p.avisos) console.log(`  Aviso: ${a}`);
for (const e of p.errores) console.log(`  PROBLEMA: ${e}`);
console.log('');

if (registro[pieza] && !opciones.repetir) {
  p.errores.push('ya subido');
  console.log(`"${pieza}" ya se subió. Para subirlo otra vez (queda un video nuevo, el anterior no se borra): --repetir`);
}
if (opciones.simular) {
  console.log(p.errores.length ? 'Simulación: hay problemas que impedirían la subida.' : 'Simulación: todo listo. No se subió nada.');
  process.exit(p.errores.length ? 1 : 0);
}
if (p.errores.length) salir('No se subió nada.');

// --- Subida real ---
const canal = await canalDe(await token());
if (canal?.id !== CANAL_ID) salir(`La autorización guardada es de otro canal (${canal?.nombre ?? 'sin canal'}). Corre: node subir.mjs --autorizar`);
console.log(`Canal: ${canal.nombre} (${canal.id})`);

const metadatos = {
  snippet: {
    title: p.titulo,
    description: p.descripcion,
    tags: p.etiquetas,
    categoryId: CATEGORIA,
    defaultLanguage: IDIOMA,
    defaultAudioLanguage: IDIOMA,
  },
  status: {
    privacyStatus: 'private', // siempre: si no se indica, la API lo publicaría directamente
    selfDeclaredMadeForKids: false,
    containsSyntheticMedia: true, // voz sintética realista (canal/youtube/canal-youtube-v2.md, sección 7)
    license: 'youtube',
    embeddable: true,
    publicStatsViewable: true,
    ...(fecha ? {publishAt: fecha.toISOString()} : {}),
  },
};

let video;
try {
  video = await subirVideo(p.archivo, p.tamano, metadatos);
} catch (e) {
  salir(`\nNo se pudo subir el video: ${e.message}\nNo quedó ningún video a medio subir en el canal: se puede volver a correr el comando.`);
}

const anterior = registro[pieza];
registro[pieza] = {
  videoId: video.id,
  enlace: `https://youtu.be/${video.id}`,
  studio: `https://studio.youtube.com/video/${video.id}/edit`,
  subido: new Date().toISOString(),
  archivo: rel(p.archivo),
  titulo: p.titulo,
  privacidad: video.status?.privacyStatus ?? 'private',
  programado: video.status?.publishAt ?? null,
  portada: p.portada ? 'pendiente' : 'no corresponde',
  subtitulos: p.subtitulos ? 'pendiente' : 'no corresponde',
  listas: [],
  ...(anterior ? {anteriores: [...(anterior.anteriores ?? []), {videoId: anterior.videoId, enlace: anterior.enlace, subido: anterior.subido}]} : {}),
};
guardarRegistro();
console.log(`Video subido: ${registro[pieza].enlace} (privacidad: ${registro[pieza].privacidad})`);
if (registro[pieza].privacidad !== 'private') console.log('ATENCIÓN: YouTube no lo dejó privado. Revísalo en Studio ahora.');

const pendientes = [];
if (p.portada) {
  try {
    await ponerPortada(video.id, p.portada);
    registro[pieza].portada = 'lista';
    console.log('Portada: lista');
  } catch (e) {
    registro[pieza].portada = `falló: ${e.message}`;
    pendientes.push(
      e.estado === 403
        ? 'Portada: YouTube no deja poner portadas personalizadas todavía. Verifica el teléfono del canal (Studio → Configuración → Canal → Acceso a funciones) y súbela a mano en Studio.'
        : `Portada: ${e.message}`,
    );
  }
  guardarRegistro();
}
if (p.subtitulos) {
  try {
    await ponerSubtitulos(video.id, p.subtitulos);
    registro[pieza].subtitulos = 'listos';
    console.log('Subtítulos: listos');
  } catch (e) {
    registro[pieza].subtitulos = `falló: ${e.message}`;
    pendientes.push(`Subtítulos: ${e.message}`);
  }
  guardarRegistro();
}
for (const titulo of p.listas) {
  try {
    const l = await agregarALista(video.id, titulo);
    registro[pieza].listas.push(titulo);
    console.log(`Lista "${titulo}": agregado${l.creada ? ' (la lista no existía: se creó PRIVADA; hazla pública en Studio cuando quieras mostrarla)' : ''}`);
  } catch (e) {
    pendientes.push(`Lista "${titulo}": ${e.message}`);
  }
  guardarRegistro();
}

console.log(`\nRegistro: ${rel(registroPath)}`);
console.log(`Revisar en Studio: ${registro[pieza].studio}`);
if (pendientes.length) console.log('\nQuedó pendiente:\n' + pendientes.map((x) => `  - ${x}`).join('\n'));
console.log(
  fecha
    ? `\nQueda privado hasta el ${fecha.toLocaleString('es', {dateStyle: 'full', timeStyle: 'short'})}, cuando YouTube lo publica solo.`
    : '\nEl video está PRIVADO. Para publicarlo: Studio → Contenido → Visibilidad.',
);
