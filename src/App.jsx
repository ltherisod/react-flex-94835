import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import ItemCount from './components/ItemCount'
import ItemListContainer from './components/ItemListContainer'
import Navbar from "./components/Navbar"
import NavbarRB from './components/NavbarRB';

function App() {

  return (
  <>

    <NavbarRB/>
    <ItemListContainer greeting='Bienvenidos a React 🥳' />
    <ItemCount initial={1} stock={15}/>
  </>
  )
}

export default App
