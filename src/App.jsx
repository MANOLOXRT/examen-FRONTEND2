import { ComponenteUno } from './components/ComponenteUno';
import { ComponenteDos } from './components/ComponenteDos';
import './components/estilos.css';

function App() {
  return (
    <div className="maquetacion-container">
      <ComponenteUno />
      <div className="area-central">
        <ComponenteDos />
      </div>
    </div>
  );
}
export default App;