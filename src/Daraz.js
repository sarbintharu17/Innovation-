import React from 'react'
import { Link } from 'react-router-dom'
export default function Daraz() {

    let daraz = [
         {
            "name": "Reusable Rubber Gloves Long Rubber Latex Cleaning Gloves.",
            "price": "Rs.99",
            "image": "https://img.drz.lazcdn.com/g/kf/S88991ccf2e4f4e6f91cffbdccca25138W.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.170",
            "discount":"60% off"
        },
        {
            "name": "Mamaearth Rice Dewy Bright Face Wash With Rice Water & Niacinamide for Glass Skin.",
            "price": "Rs.399",
            "image": "https://img.drz.lazcdn.com/g/kf/S07f9ff5855d544bdac9e62ab457d22ad4.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.500",
            "discount":"40% off"
        },
        {
            "name": "ACS Magnetic Water Stand.",
            "price": "Rs.99",
            "image": "https://img.drz.lazcdn.com/static/np/p/7cb27cfb0e8d6aad39c95c8a35a4336d.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.200",
            "discount":"60% off"
        },
        {
            "name": "Premium Modern Design Bluetooth Earbuds.",
            "price": "Rs.1000",
            "image": "https://img.drz.lazcdn.com/static/np/p/250d6e1454583c92d0c8307619daec62.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.1999",
            "discount":"45% off"
        },
        {
            "name": "Truepower Instant Electric Water Heating Tap With Led Teamprature Display Hot And Cold.",
            "price": "Rs.1787",
            "image": "https://img.drz.lazcdn.com/g/kf/S1bf642b7804047c899d19aab95d5c055O.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.2000",
            "discount":"11% off"
        },
              {
            "name": "Unidus Long Love Premium Korean Condom with Climax Control Cream 10 Pcs.",
            "price": "Rs.608",
            "image": "https://img.drz.lazcdn.com/static/np/p/c9c4074abb0f70f310a675d7020e4839.png_400x400q80.png_.avif",
            "actualprice":"Rs.620",
            "discount":"2% off"
        },
              {
            "name": "Arksh Food Luxury Non Dairy Creamer - 400gm.",
            "price": "Rs.372",
            "image": "https://img.drz.lazcdn.com/g/kf/Sf4e7029981374b31866a8ba173332bbbU.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.399",
            "discount":"7% off"
        },
              {
            "name": "Strength Training Hand Grip Strengthener 5-60 KG or 10-40 kg.",
            "price": "Rs.145",
            "image": "https://img.drz.lazcdn.com/static/np/p/4aafbd332c99c34117106e1680e79bf9.jpg_400x400q80.jpg_.avif",
            "actualprice":"Rs.150",
            "discount":"3% off"
        },

    ]

  return (
        <div style ={{ display:"grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: "20px",   columnGap: "0px", backgroundColor:"#F3F4F6"}}>
        {daraz.map((daraz) =>(
        <div style ={{ height: "400px",width: "300px",    border: "1px solid #ddd8d8",
        marginLeft: "35px", marginTop:"10px"}}>
    
            <img src={daraz.image} style={{height:"30vh", width:"100%"}}/>
            <h4 style ={{margin :"0"}}>{daraz.name}</h4>
            <h2 style ={{color :" #C76E00",margin:"0", marginTop:"5px"}}>{daraz.price}</h2>
            <span style ={{textDecoration :"line-through", fontsize:"5px", opacity:"60%"}}>{daraz.actualprice}</span>
            <h3 style={{margin:"0"}}>{daraz.discount}</h3>
            <Link to='/daraz-info' state={daraz}>See More</Link>

            </div>
    ))}</div>
  )
}
