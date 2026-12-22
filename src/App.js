import React from 'react'
import Header from './Header'
import Paragraph from './Paragraph'
import Button from './Button'
import Footer from './Footer'
import Student from './Student'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Product from './Product'
import Daraz from './Daraz'
// import './App.css'
export default function App() {

  return (


    <BrowserRouter>
      <Routes>
        <Route path = '/' element ={<Daraz/>}/>
        
        <Route path = '/home' element ={<Footer/>}/>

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
