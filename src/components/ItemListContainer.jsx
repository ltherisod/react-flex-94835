import React, {useState, useEffect} from 'react'
import { getProducts } from '../mocks/data'
import ItemList from './ItemList'


const ItemListContainer = ({greeting}) => {
  const [data, setData]= useState([])

  useEffect(()=> {
    getProducts()
    .then((res)=> setData(res))
  },[])
    console.log(data)
  return (
    <div>
        <h1>{greeting}</h1>
        <ItemList data={data}/>
    </div>
  )
}

export default ItemListContainer