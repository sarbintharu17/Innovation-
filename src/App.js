import React from 'react'
import Header from './Header'
import Paragraph from './Paragraph'
import Button from './Button'
import Footer from './Footer'
import Student from './Student'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Product from './Product'
import Daraz from './Daraz'
import DetailPage from './DetailPage'
import Rendering from './Rendering'
import DarazInfo from './DarazInfo'
// import './App.css'
export default function App() {

  return (


    <BrowserRouter>
      <Routes>
        <Route path = '/' element ={<Product/>}/>
        <Route path = '/home' element ={<Footer/>}/>
        <Route path = '/detail-page' element={<DetailPage/>}/>
        <Route path ='/render' element={<Rendering/>}/>
        <Route path = '/daraz' element={<Daraz/>}/>
        <Route path = '/daraz-info' element={<DarazInfo/>}/>
      </Routes>
    </BrowserRouter>
  //  <div>
//     {/* <Header/>
//     <Paragraph/>
//     <Button/>
//     <Footer/> */}
// {/* 
//     <Student name = {"Sarbin"} roll= {"32"}/> */}
  
  //  </div>
  )
}
