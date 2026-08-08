import React, {useState, useEffect} from 'react'
import { getProducts } from '../mocks/data'
import ItemList from './ItemList'
import { useParams } from 'react-router-dom'


const ItemListContainer = ({greeting}) => {
  const [data, setData]= useState([])

 const {type}= useParams()

  useEffect(()=>{
  
    //1. PEDIR DATOS
    getProducts()
    .then((res)=> {
      if(type){
        //filtro
        setData(res.filter((prod)=> prod.category === type))
      }else{
        //no filtro
        setData(res)
      }
    })//trato la promesa
    .catch((error)=> console.log(error))//atrapo el error
   
  },[type])
   
  return (
    <div>
        <h1>{greeting}</h1>
        <ItemList data={data}/>
    </div>
  )
}

export default ItemListContainer