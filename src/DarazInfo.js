import React from 'react'
import {useLocation} from 'react-router-dom'
export default function DarazInfo() {
   const location =useLocation()
   console.log(location.state) 
   const daraz = location.state
  return (
    <div>
        <div style ={{ height: "400px",width: "300px",    border: "1px solid #ddd8d8",
        }}>
    
            <img src={daraz.image} style={{height:"250px", width:"300px"}}/>
            <h4 style ={{margin :"0"}}>{daraz.name}</h4>
            <h2 style ={{color :" #C76E00",margin:"0", marginTop:"5px"}}>{daraz.price}</h2>
            <span style ={{textDecoration :"line-through", fontsize:"5px", opacity:"60%"}}>{daraz.actualprice}</span>
            <h3 style={{margin:"0"}}>{daraz.discount}</h3>
        </div>
        </div>
  )
}
