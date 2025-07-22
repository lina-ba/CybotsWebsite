import { useState } from 'react'
import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Homepage from './components/Homepage'
import Propos from './components/Propos'
import NavBar from './components/NavBar'
import Competences from './components/Competences'

import  Produits from './components/Produits'
import  Contact from './components/Contact'
import  Footer from './components/Footer'
// import  Verif from './pages/Verif'
 

function App() {
  return (
  
    <>
      <NavBar/>
      <Homepage/>
      <Propos/>
      <Competences/>
      <Produits/>
      <Contact/>
      <Footer/>
      {/* <Verif/> */}
      {/* <BrowserRouter>
        <Routes>
          <Route index element={<WebDev/>}></Route>
          <Route path="/webdev" element={<WebDev/>}></Route>
        </Routes>
      </BrowserRouter> */}
      
    </>
  )
}

export default App
