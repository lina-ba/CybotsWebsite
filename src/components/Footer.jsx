import React from 'react'
import '../cssFiles/Footer.css'
import '../App.css'
function Footer () {
  return (
     < footer className="section" id="footer" >
        <div className='highContainer' style={{color:"white"}}>
            <img id='logo' src="grayLogo.png" alt="" /> 
            <div className="Desc cybot">
              <h2>CYBOTS</h2>
              <p id="cybotDesc">Solutions technologiques innovantes combinant IA, blockchain et développement web moderne pour transformer votre business.</p>
            </div>
            <div className="Desc" id="navg" >
                <h2 >Navigation</h2>
                <p>Acceuil</p>
                <p>À propos</p>
                <p>Compétences</p>
                <p>Produit</p>
                <p>Contact</p>
            </div>
            <div className="Desc" id="serv">
                <h2>Services</h2>
                <p>Développement Web</p>
                <p>Intelligence Artificielle</p>
                <p>Blockchain</p>
                <p>Intégration Robotique</p>
            </div>
        </div>
        <div className='lowContainer'>
          <p >© 2025 CYBOTS. Tous droits réservés. | Développé par CYBOTS</p>
         <div className='writing'>
          <p>Mentions légales</p>
          <p>Politique de confidentialité</p>
         </div> 
       </div>
  </footer>
      
       
  
   )
}

export default Footer
