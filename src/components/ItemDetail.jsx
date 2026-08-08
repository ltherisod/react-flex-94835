import React, { useState } from 'react'
import ItemCount from './ItemCount'
import { Link } from 'react-router-dom'

const ItemDetail = ({detail}) => {



  const onAdd = (cantidad)=> {
    addItem(detail, cantidad)
    setPurchased(true)
  }

  return (
    <div
    style={{
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px'
      }}>
        <h2>Detalle de: {detail.name}</h2>
        <img src={detail.img} alt={detail.name}/>
        <p>{detail.description}</p>
        <p>${detail.price},00</p>
        <p>stock: {detail.stock} unidades disponibles</p>
        <ItemCount stock={detail.stock} onAdd={onAdd}/>
       
      </div>
  )
}

export default ItemDetail