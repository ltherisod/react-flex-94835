import React from 'react'

const ItemListContainer = ({greeting}) => {
    // console.log(props)
    // const {greeting}=props
    console.log('itemlistContainer')
  return (
    <div>
        <h1>{greeting}</h1>
    </div>
  )
}

export default ItemListContainer