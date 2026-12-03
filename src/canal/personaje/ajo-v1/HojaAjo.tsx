import {AbsoluteFill, Interactive} from 'remotion';
import {Ajo} from '../../../comun/ajo/Ajo';

// Hoja de personaje de Ajo (1920 × 1080): expresiones arriba, poses abajo.
// Cada Ajo mide 360 × 520 y se muestra a escala 0,6 (216 × 312), en columnas de 300 px.
export const HojaAjo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #1d2240 0%, #0b0d17 75%)'}}
      />
      <Interactive.Div
        name="Título"
        style={{position: 'absolute', top: 30, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: 54, color: '#fff4d2'}}
      >
        Ajo · hoja de personaje
      </Interactive.Div>

      <Interactive.Div name="Encabezado expresiones" style={{position: 'absolute', top: 112, left: 90, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 32, color: '#f4c430'}}>
        Expresiones
      </Interactive.Div>
      <Ajo name="Feliz" expresion="feliz" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 102, top: 150, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Sorprendido" expresion="sorprendido" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 402, top: 150, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Pensativo" expresion="pensativo" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 702, top: 150, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Asustado" expresion="asustado" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 1002, top: 150, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Guiño" expresion="guino" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 1302, top: 150, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Dudoso" expresion="dudoso" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 1602, top: 150, scale: 0.6, transformOrigin: '0 0'}} />
      <Interactive.Div
        name="Nombres de expresiones"
        style={{position: 'absolute', top: 466, left: 60, width: 1800, display: 'flex', fontFamily: 'Segoe UI, Arial, sans-serif', fontSize: 26, color: '#fff4d2'}}
      >
        <div style={{width: 300, textAlign: 'center'}}>Feliz</div>
        <div style={{width: 300, textAlign: 'center'}}>Sorprendido</div>
        <div style={{width: 300, textAlign: 'center'}}>Pensativo</div>
        <div style={{width: 300, textAlign: 'center'}}>Asustado</div>
        <div style={{width: 300, textAlign: 'center'}}>Guiño</div>
        <div style={{width: 300, textAlign: 'center'}}>Dudoso</div>
      </Interactive.Div>

      <Interactive.Div name="Encabezado poses" style={{position: 'absolute', top: 540, left: 90, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 32, color: '#f4c430'}}>
        Poses
      </Interactive.Div>
      <Ajo name="Reposo" expresion="feliz" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 102, top: 578, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Con lupa" expresion="feliz" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 402, top: 578, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Saludo" expresion="feliz" pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 702, top: 578, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Brazos arriba" expresion="sorprendido" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 1002, top: 578, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Hombros" expresion="dudoso" pose="hombros" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 1302, top: 578, scale: 0.6, transformOrigin: '0 0'}} />
      <Ajo name="Con taza" expresion="feliz" pose="taza" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 1602, top: 578, scale: 0.6, transformOrigin: '0 0'}} />
      <Interactive.Div
        name="Nombres de poses"
        style={{position: 'absolute', top: 894, left: 60, width: 1800, display: 'flex', fontFamily: 'Segoe UI, Arial, sans-serif', fontSize: 26, color: '#fff4d2'}}
      >
        <div style={{width: 300, textAlign: 'center'}}>Reposo</div>
        <div style={{width: 300, textAlign: 'center'}}>Con lupa</div>
        <div style={{width: 300, textAlign: 'center'}}>Saludo</div>
        <div style={{width: 300, textAlign: 'center'}}>Brazos arriba</div>
        <div style={{width: 300, textAlign: 'center'}}>Hombros (no sé)</div>
        <div style={{width: 300, textAlign: 'center'}}>Con taza</div>
      </Interactive.Div>

      <Interactive.Div
        name="Nota"
        style={{position: 'absolute', top: 990, left: 0, right: 0, textAlign: 'center', fontFamily: 'Segoe UI, Arial, sans-serif', fontSize: 24, color: '#fff4d2', opacity: 0.65}}
      >
        Cualquier expresión combina con cualquier pose. Respira, parpadea y mueve branquias y cola solo; puede mirar hacia ambos lados.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
