import { useState } from 'react'
import React from 'react';
import './App.css'
import Homepage from './components/Homepage'
import Propos from './components/Propos'
import NavBar from './components/NavBar'
import Competences from './components/Competences'
import  Produits from './components/Produits'
import  Contact from './components/Contact'
import  Footer from './components/Footer'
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
      
    </>
  )
}

export default App
