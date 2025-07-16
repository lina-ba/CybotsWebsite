import React from 'react'
import '../cssFiles/Footer.css'
import '../App.css'
function Footer () {
  return (
     <div className="section" id="footer" >
       <footer>
        <img id='logo' src="greyLogo.png" alt="" />
        <div className="Desc">
          <h2>CYBOTS</h2>
          <p className="">Solutions technologiques innovantes combinant IA, blockchain et développement web moderne pour transformer votre business.</p>
        </div>
        <div className="Desc" id="navg">
          <h2 >Navigation</h2>
           <p>Acceuil</p>
           <p>À propos</p>
           <p>Compétences</p>
           <p>Produit</p>
           <p>Contact</p>
        </div>
        <div className="Desc">
            <h2>Services</h2>
            <p>Développement Web</p>
            <p>Intelligence Artificielle</p>
            <p>Blockchain</p>
            <p>Intégration Robotique</p>
        </div>
        <hr />
        <p>© 2025 CYBOTS. Tous droits réservés. | Développé par CYBOTS</p>
         <p>Mentions légales</p>
         <p>Politique de confidentialité</p>
  </footer>
      </div>
       
  
   )
}

export default Footer
