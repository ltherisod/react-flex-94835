//1. IMPORT DEL HOOK
import React,{useState} from 'react'
//REGLA 1: HOOKS SIEMPRE DENTRO DEL COMPONENTE
// const [count, setCount]= useState(1)
const ItemCount = ({initial, stock}) => {
    // let num = 99
    //REGLA 2: DENTRO DE IFS Y LOOPS
    // if(pepe){
    //     const [count, setCount]= useState(1)
    // }
    //REGLA 3: LOS HOOKS SE DELARAN AL PRINCIPIO
    const [count, setCount]= useState(initial)
    //ESTRUCTURA DE DECLARACION DEL HOOK
    // const [variableDeEstado, funcionModificadora] = useState(valorInicial)
    

    const sumar = () =>{
        if(count < stock){

            setCount(count + 1)
        }
    }


       const restar = () =>{
        if(count > 0){

            setCount(count - 1)
        }
    }
 

console.log('ItemCount')
  return (
    <div>
        <button onClick={restar} disabled={count === 0} className='btn btn-danger'>-</button>
        <span className='btn'>{count}</span>
        <button onClick={sumar} className='btn btn-success'>+</button>
    </div>
  )
}

export default ItemCount