import { useState } from 'react'
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Homepage from './components/Homepage'
import Propos from './components/Propos'
import NavBar from './components/NavBar'
import Competences from './components/Competences'

import  Produits from './components/Produits'
import  Contact from './components/Contact'
import  Footer from './components/Footer'
import  Verif from './pages/Verif'
 

function App() {
  return (
   <Router>
    
      <NavBar/>
      <Routes>
          <Route path="/" element= {
            <>
          <Homepage/>
          <Propos/>
          <Competences/>
          <Produits/>
          <Contact/>
          <Footer/>
          </>
          }/>
        
         <Route path="/produit/verif" element={<Verif/>}></Route>
        </Routes>
  </Router>  
      
    
  )
}

export default App
