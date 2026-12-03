import {loadFont as cargarFredoka} from '@remotion/google-fonts/Fredoka';
import {loadFont as cargarNunito} from '@remotion/google-fonts/Nunito';

// Tipografías del canal (Google Fonts, licencia SIL Open Font License: uso comercial permitido).
// - Fredoka: títulos y números.  - Nunito: textos.
// Importar este archivo carga las dos; en los estilos se escribe el nombre literal
// ('Fredoka' o 'Nunito') para que Studio pueda editarlo.
cargarFredoka('normal', {weights: ['500', '600', '700'], subsets: ['latin', 'latin-ext']});
cargarNunito('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin', 'latin-ext']});

export const FUENTE_TITULOS = 'Fredoka';
export const FUENTE_TEXTOS = 'Nunito';

// Números con punto de miles, como se escriben en pantalla: 1674 → "1.674"; 70.24 → "70,24".
export const formatearNumero = (valor: number, decimales = 0): string => {
  const [entero, fraccion] = Math.abs(valor).toFixed(decimales).split('.');
  const conMiles = entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${valor < 0 ? '−' : ''}${conMiles}${fraccion ? `,${fraccion}` : ''}`;
};
