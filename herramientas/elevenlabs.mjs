// Cliente de ElevenLabs compartido por todas las herramientas.
// La clave vive en herramientas/.env (nunca en el .env de la raíz: Remotion lo inyecta
// en la página de vista previa). Este archivo solo la carga en el entorno del proceso;
// nunca la imprime.
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';

const envPath = fileURLToPath(new URL('./.env', import.meta.url));

if (!process.env.ELEVENLABS_API_KEY) {
  if (!existsSync(envPath)) {
    console.error(
      'Falta herramientas/.env. Conectá la cuenta con:\n' +
        '  cd herramientas; npx -y @elevenlabs/cli@latest onboard init',
    );
    process.exit(1);
  }
  process.loadEnvFile(envPath);
}

export const client = new ElevenLabsClient();

// Ajustes de voz del canal (eleven_v4 solo usa stability y similarityBoost).
// Punto de partida de la skill para narración; se ajustan con pruebas y se anotan en canal/voz.md.
export const MODELO = 'eleven_v4';
export const IDIOMA = 'es';
export const AJUSTES_NARRACION = {stability: 0.7, similarityBoost: 0.5};
