import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import ItemListContainer from './components/ItemListContainer'
import NavbarRB from './components/NavbarRB';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ItemDetailContainer from './components/ItemDetailContainer';
import Error from './components/Error';

function App() {

  return (
  <BrowserRouter>
    <NavbarRB/>
    <Routes>
        <Route path='/' element={  <ItemListContainer greeting="Bienvenidos a mi App!"/>}/>
        <Route path='/category/:type' element={  <ItemListContainer greeting="Categoría: "/>}/>
        <Route path='/item/:id' element={ <ItemDetailContainer/> }/>
        <Route path='*' element={<Error/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
