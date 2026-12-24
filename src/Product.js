import React from 'react'
import { Link } from 'react-router-dom'
export default function Product() {
    // object
    let products =[
        {
            "name": "First",
            "price": 300,
            "description":"blue in color",
            "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        },
        {
            "name": "Second",
            "price": 300,
            "description":"blue in color",
            "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        },
        {
            "name": "Third",
            "price": 300,
            "description":"blue in color",
            "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        }, 
        {
            "name": "Fourth",
            "price": 300,
            "description":"blue in color",
            "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        }
        // {
        //     "name": "Harpic",
        //     "price": 300,
        //     "description":"blue in color",
        //     "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        // },
        // {
        //     "name": "Harpic",
        //     "price": 300,
        //     "description":"blue in color",
        //     "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        // },
        // {
        //     "name": "Harpic",
        //     "price": 300,
        //     "description":"blue in color",
        //     "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        // },
        // {
        //     "name": "Harpic",
        //     "price": 300,
        //     "description":"blue in color",
        //     "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        // },
        // {
        //     "name": "Harpic",
        //     "price": 300,
        //     "description":"blue in color",
        //     "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        // },
        // {
        //     "name": "Harpic",
        //     "price": 300,
        //     "description":"blue in color",
        //     "image": "https://www.harpic.co.in/static/290f937bae5d0064c964d0120b232c58/2a7e5/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp"
        // }

    ]

  return (
    // <div style =
    // {{
    //     height: "400px",
    //     width: "300px",
    //     border:"2px solid black"

    
    // }}>
    // //      {/* <img src={products.image} style={{height:"40%", width:"100%"}}/>
    //     <h1>{products.name}</h1>
    //     <h3>{products.price}</h3>
    //     <p>{products.description}</p> */}

    // </div>

    <div style ={{ display:"flex", justifyContent:"space-evenly", flexWrap:"wrap"}}>
        {products.map((products) =>(
        <div style ={{   
            height: "600px",
            width: "300px",
            border:"2px solid black"}}>
    
            <img src={products.image} style={{height:"400px", width:"300px"}}/>
            <h1>{products.name}</h1>
            <h3>{products.price}</h3>
            <p>{products.description}</p> 
            <Link to='/detail-page' state={products}>View Detail</Link>

        </div>
    ))}
    </div>
  )
}
