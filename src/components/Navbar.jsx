//IMPORTS

//IMPORT CSS
import "../assets/css/Navbar.css"

//IMPORT IMGS
import logo from "../assets/img/logo-shop.png"

//IMPORT COMPONENTE
import CartWidget from "./CartWidget"


//1. DECLARO EL COMPONENTE
const Navbar = ({count})=> {
    console.log('Navbar')
    return(
        <nav className='nav-container'>
           <a className="anchor-nav" href="">
            <img alt='logo' src={logo} style={{width:'8rem'}}/>
           </a>
           <a className="anchor-nav" href="">Nuevos</a>
           <a className="anchor-nav" href="">Ofertas</a>
           <a className="anchor-nav" href="">Más Vendidos</a>
            <CartWidget count={count}/>
        </nav>
    )
}


//EXPORTO EL COMPONENTE PARA PODER USARLO
export default Navbar