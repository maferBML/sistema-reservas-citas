import Home from "./components/Home"
import Reservas from "./components/Reservas"
import Servicios from './components/Servicios'
import Iniciosesion from './components/Iniciosesion'
import Registrar from './components/Registrar'
import Cita from './components/Cita'

function App() {

  return (
    <div>
      <Home/>
      {/* <Registrar /> */}
      {/* <Iniciosesion /> */}
      {/* <Servicios /> */}
      <Cita />
    </div>
  )
}

export default App