import {AbsoluteFill} from 'remotion';
import {Estrellas} from '../../comun/espacio/Estrellas';
import {Luna} from '../../comun/espacio/Luna';
import {MapaPlano} from '../../comun/espacio/MapaPlano';
import {Sol} from '../../comun/espacio/Sol';
import {Tierra} from '../../comun/espacio/Tierra';
import {Barra} from '../../comun/graficos/Barra';
import {Texto} from '../../comun/graficos/Texto';
import {Velocimetro} from '../../comun/graficos/Velocimetro';

// Lámina de las piezas reutilizables del canal (src/comun/), para revisarlas juntas.
export const Piezas: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #1d2240 0%, #0b0d17 75%)'}} />
    <Estrellas name="Estrellas" cantidad={160} semilla={1} />
    <Texto name="Título" style={{left: 0, right: 0, top: 24, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52}}>
      Piezas del canal
    </Texto>
    <Tierra name="Tierra América" longitud={-65} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador sombra style={{left: 40, top: 120}} />
    <Tierra name="Tierra Europa y África" longitud={20} inclinacion={20} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 470, top: 120}} />
    <Tierra name="Tierra Asia" longitud={110} inclinacion={-10} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 900, top: 120}} />
    <Luna name="Luna culpable" cara="culpable" color="#d8d4ea" style={{left: 1380, top: 130}} />
    <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: 1580, top: 90, scale: 0.8}} />
    <Velocimetro name="Velocímetro" valor={1674} maximo={2000} prefijo="" style={{left: 1460, top: 360}} />
    <MapaPlano name="Mapa plano" colorOceano="#3159b8" colorTierra="#45b07a" opacidadContinentes={1} style={{left: 60, top: 600}} />
    <Barra name="Barra Quito" etiqueta="Quito" valor="1.674 km/h" progreso={1} largo={560} color="#e63946" style={{left: 960, top: 640}} />
    <Barra name="Barra Madrid" etiqueta="Madrid" valor="1.275 km/h" progreso={0.76} largo={560} color="#2a9d8f" style={{left: 960, top: 780}} />
  </AbsoluteFill>
);
