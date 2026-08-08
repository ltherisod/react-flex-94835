import React, {useContext} from 'react'
import { BsCart4 } from "react-icons/bs";
import Badge from 'react-bootstrap/Badge';
import { CartContext } from '../context/CartContext';

const CartWidgetRI = () => {
  const {cart}= useContext(CartContext)
  console.log(cart)



  
  return (
    <div>
        <BsCart4 fontSize={'1.4rem'} color='black'/>
        <Badge bg="danger">
    5
      </Badge>
    </div>
  )
}

export default CartWidgetRI