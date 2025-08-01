import { useState } from 'react'
import React from 'react';
import { BrowserRouter as Router, Routes, Route ,useLocation } from 'react-router-dom';
import './App.css'
import Homepage from './components/Homepage'
import Propos from './components/Propos'
import NavBar from './components/NavBar'
import Competences from './components/Competences'

import  Produits from './components/Produits'
import  Contact from './components/Contact'
import  Footer from './components/Footer'
import  Verif from './pages/Verif'
import Chatbot from './components/Chatbot' 
 
// useLocation() hook can only be used inside components that are children of <Router>.
function AppContent() {
  const location = useLocation();

  // Hide NavBar on /produit/verif
  const hideNavBar = location.pathname === '/produit/verif';

  return (
    <>
      {!hideNavBar && <NavBar />} 
       <Chatbot /> 
      <Routes>
        <Route
          path="/"
          element={
            <>
             
              <Homepage />
              <Propos />
              <Competences />
              <Produits />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route path="/produit/verif" element={<Verif />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;