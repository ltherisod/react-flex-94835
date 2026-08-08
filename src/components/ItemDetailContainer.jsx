import React, { useEffect, useState } from 'react'
import { getOneProduct } from '../mocks/data'
import ItemDetail from './ItemDetail'
import { useParams } from 'react-router-dom'
import LoaderComponent from './LoaderComponent'

const ItemDetailContainer = () => {
    const [detail, setDetail]=useState({})
    const [loading, setLoading]= useState(true)
    // const param = useParams()
     console.log('ItemDetailContainer')
    const {id}= useParams()

    useEffect(()=> {
        getOneProduct(id)
        .then((res)=> setDetail(res))
        .finally(()=> setLoading(false))
    },[id])

  return (
    <>
       {loading ? <LoaderComponent text='Cargando detalle...'/> :  <ItemDetail detail={detail} />}
    </>
  )
}

export default ItemDetailContainer