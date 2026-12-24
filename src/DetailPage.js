import React from 'react'
import { useLocation } from 'react-router-dom'

export default function DetailPage() {
    const location = useLocation()
    console.log(location.state)
    const products = location.state
  return (
    <div>
        <div style ={{   
            height: "550px",
            width: "300px",
            border:"2px solid black"}}>
        <img src={products.image} style={{height:"400px", width:"300px"}}/>
        <h1>{products.name}</h1>
        <h3>{products.price}</h3>
        <p>{products.description}</p> 
    </div>
    </div>
  )
}
