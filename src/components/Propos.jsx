import React from 'react'
import '../cssFiles/Propos.css'
function Propos() {
  return (
      <div className=" section white-section lightSection" id="propos"> 
        <div className='Propos'>
            <div className='block1'>
              <div className='text1'>
                  <h2>À propos de Cybots</h2>
                  <p>CYBOTS est une entreprise technologique spécialisée dans le développement de solutions innovantes combinant intelligence artificielle, blockchain et développement web moderne.
                    Notre mission est de transformer la façon dont les organisations gèrent l'authentification et la vérification de documents grâce à des technologies de pointe.
                    Avec notre expertise en MERN Stack, intelligence artificielle et blockchain, nous créons des solutions sur mesure qui répondent aux défis technologiques les plus complexes.
                  </p>
               </div>
              <img id="logoPropos" src="logo.png" alt="" />
              </div>
            <div className="block2">
              <div className="text2">
                  <h2 id="valeurs" >Nos valeurs</h2>
                  <p style={{textAlign:"center", fontSize:'1.3rem'}}>Les principes qui guident notre approche technologique</p>
               </div>
               <div className="borders">
                    <div className="border">
                          <img className='bimg' src="innov.png" alt="" />
                          <h3 id="title">Innovation</h3>
                          <p> Nous repoussons constamment les limites technologiques pour créer des solutions d'avant-garde.</p>
                    </div>
                    <div className="border">
                          <img style={{width:"8rem",height:"3.5rem"}} className='bimg'src="fiabilité.png" alt="" />
                          <h3 id="title">Fiabilité</h3>
                          <p> Nos solutions sont conçues pour offrir une sécurité et une performance maximales.</p>
                    </div>
                    <div className="border">
                        <img className='bimg'src="exell.png" alt="" />
                        <h3 id="title">Excellence</h3>
                        <p> Nous visons l'excellence dans chaque projet, de la conception à la livraison.</p>
                    </div>
                </div>
               </div>
            </div>

       </div>
  )
}

export default Propos
