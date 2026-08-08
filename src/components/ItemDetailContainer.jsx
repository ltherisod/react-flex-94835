import React, { useEffect, useState } from 'react'
import { getOneProduct } from '../mocks/data'
import ItemDetail from './ItemDetail'
import { useParams } from 'react-router-dom'

const ItemDetailContainer = () => {
    const [detail, setDetail]=useState({})
    // const param = useParams()
    // console.log(param, 'param')
    const {id}= useParams()

    useEffect(()=> {
        getOneProduct(id)
        .then((res)=> setDetail(res))
        .finally(()=> setLoader(false))
    },[id])

  return (
    <>
        <ItemDetail detail={detail}/>
    </>
  )
}

export default ItemDetailContainer