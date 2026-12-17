// Uso (desde la raíz del proyecto): node herramientas/revision/fotogramas.mjs <carpeta-salida> <id>:<f1,f2,...> [<id>:<...>]
// Empaqueta el proyecto una sola vez y exporta varios fotogramas sueltos en JPEG.
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(new URL('../../package.json', import.meta.url));
const {bundle} = require('@remotion/bundler');
const {renderStill, selectComposition} = require('@remotion/renderer');
const [salida, ...pedidos] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: fileURLToPath(new URL('../../src/index.ts', import.meta.url)), publicDir: fileURLToPath(new URL('../../public', import.meta.url))});
const port = Number(process.env.REMOTION_PORT) || 3037;
for (const pedido of pedidos) {
  const [id, lista] = pedido.split(':');
  const composition = await selectComposition({serveUrl, id, inputProps: {}, port});
  for (const f of lista.split(',').map(Number)) {
    const output = path.join(salida, `${id}-${String(f).padStart(4, '0')}.jpeg`);
    await renderStill({serveUrl, composition, frame: f, output, imageFormat: 'jpeg', jpegQuality: 80, inputProps: {}, port});
  }
  console.log('ok', id);
}
