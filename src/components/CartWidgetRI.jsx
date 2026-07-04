import React from 'react'
import { BsCart4 } from "react-icons/bs";
import Badge from 'react-bootstrap/Badge';

const CartWidgetRI = () => {
  return (
    <div>
        <BsCart4 fontSize={'1.4rem'} />
        <Badge bg="danger">
        5
      </Badge>
    </div>
  )
}

export default CartWidgetRI