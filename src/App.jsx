import './App.css'
import ItemCount from './components/ItemCount'
import ItemListContainer from './components/ItemListContainer'

//1. PARA UTILIZAR UN COMPONENTE LO TENGO QUE IMPORTAR
// import + Nombre del componente + from "la direccion del archivo"
import Navbar from "./components/Navbar"

function App() {
const alumnos= ['juan', 'erica']
console.log('App')
  return (
  <>
  {/* 2. utilizacion del componente */}
    <Navbar count={8}/>
    <ItemListContainer greeting='Bienvenidos a React 🥳' alumnos={alumnos}/>
    <ItemCount initial={1} stock={15}/>
  </>
  )
}

export default App
