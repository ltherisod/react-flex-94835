import { useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../service/firebase'
import { Link } from 'react-router-dom'
import EmptyCart from './EmptyCart'
import { useForm } from 'react-hook-form'

const CheckoutRHF = () => {
 
  const [orderId, setOrderId] = useState('')
 
  const [loading, setLoading] = useState(false)
  const { cart, total, clear } = useContext(CartContext)
  const { register, handleSubmit, formState: {errors}, getValues}= useForm()
 
console.log(errors, 'errores')

  const terminarCompra = (data) => {
 
    console.log(data, 'data del form')
   
const {name, lastname, address, email} = data
   
    const orden = {
      comprador: {name, lastname, address, email},
      carrito: cart,
      total: total(),
      fecha: serverTimestamp(),
    }

    const orderColl = collection(db, 'orders')
    addDoc(orderColl, orden)
      .then((res) => {
        clear()
        setOrderId(res.id)
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false))
  }

  if (!cart.length && !orderId) {
    return <EmptyCart />
  }

  return (
    <>
      {orderId ? (
        <div className='p-4'>
          <h1>Muchas gracias por tu compra!</h1>
          <h2>Tu orden es: {orderId}</h2>
          <Link className='btn btn-dark' to='/'>Volver a home</Link>
        </div>
      ) : (
        <div>
          <h1>Complete con sus datos</h1>
         
          <form className='p-4 border rounded shadow-sm bg-light' onSubmit={handleSubmit(terminarCompra)}>
            <input className='form-control' name='name' type='text' placeholder='Ingresa tu nombre' {...register("name", {required:true, minLength:3})} />
            {errors?.name?.type === "required" && <span style={{color:'red'}}>Por favor complete este campo</span>}
            {errors?.name?.type === "minLength" && <span style={{color:'red'}}>El nombre debe contener mínimo 3 caracteres</span>}
            <input className='form-control' name='lastname' type='text' placeholder='Ingresa tu apellido' {...register("lastname", {required:true, minLength:2})} />
             {errors?.lastname?.type === "required" && <span style={{color:'red'}}>Por favor complete este campo</span>}
            {errors?.lastname?.type === "minLength" && <span style={{color:'red'}}>El apellido debe contener mínimo 2 caracteres</span>}
            <input className='form-control' name='address' type='text' placeholder='Ingresa su direccion' {...register("address", {required:true, minLength:10, maxLength:35})} />
             {errors?.address?.type === "required" && <span style={{color:'red'}}>Por favor complete este campo</span>}
            {errors?.address?.type === "minLength" && <span style={{color:'red'}}>Complete la dirección completa</span>}
            {errors?.address?.type === "maxLength" && <span style={{color:'red'}}>La dirección es demasiado larga</span>}
            <input className='form-control' name='mail' type='email' placeholder='Ingresa tu correo' {...register("email", {required:true})}  />
            {errors?.email?.type === "required" && <span style={{color:'red'}}>Por favor complete este campo</span>}
            <input className='form-control' name='secondmail' type='email' placeholder='Repetí tu correo' {...register("secondemail", {required:true, validate:{equalsMails: mail2 => mail2 === getValues().email}})}/>
              {errors?.secondemail?.type === "required" && <span style={{color:'red'}}>Por favor complete este campo</span>}
                {errors?.secondemail?.type === "equalsMails" && <span style={{color:'red'}}>Lo correos no coinciden</span>}
            <button type='submit' className='btn btn-success' disabled={loading}>
              {loading ? 'Cargando compra...' : 'Terminar Compra'}
            </button>
          </form>
        </div>
      )}
    </>
  )
}

export default CheckoutRHF
