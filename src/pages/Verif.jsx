import React from 'react'
import '../cssFiles/Verif.css'
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

function Verif (){
  const navigate = useNavigate();
  return (
    <div className="section  lightSection" id="verif"> 
         
          <div className="containerV">
              <FaArrowLeft id="arrow"
                onClick={() => navigate('/')}
                style={{ cursor: 'pointer', fontSize: '2rem', marginBottom: '1rem' }}
                title="Retour à l'accueil"
              />
            <div className="textV">
                   <h1>Verif</h1>
                   <p>Verif est une solution d'authentification intelligente qui permet de vérifier des certificats ou documents officiels de manière instantanée grâce à un QR Code sécurisé.</p>
            </div>
      
            <div className="contentVH">
               <div className="elements">
                    <h2>Fonctionnalités principales</h2>
                    <div className="element" > 
                      <img className='imgE1' src="/qr.png" alt="does'nt exist"  />
                      <div className="paragraph p1"  >
                        <h3>Génération de QR Code unique</h3>
                        <p>Chaque document reçoit un QR Code cryptographiquement sécurisé et unique</p>
                      </div >
                    </div>
                    <div className="element"> 
                      <img className='imgE2' src="/verification.png" alt="" />
                      <div className="paragraph p2">
                      <h3>Vérification automatique</h3> 
                      <p>Interface intuitive pour gérer et suivre tous vos documents authentifiés</p>
                      </div> 
                    </div>
                    <div className="element"> 
                      <img className='imgE3'  src="/tab.png" alt="" />
                      <div className="paragraph p3">
                      <h3>Tableau de bord de gestion</h3>
                      <p>Interface intuitive pour gérer et suivre tous vos documents authentifiés</p>
                    </div>
                    </div>
                    <div className="element"> 
                      <img className='imgE4' src="/blockchainB.png" alt="" />
                      <div className="paragraph p4">
                        <h3>Stockage blockchain</h3>
                        <p>Données stockées de manière décentralisée et immuable sur la blockchain</p>
                      </div> 
                    </div>
                    <br /><br />
                    <div className='btnsV'>
                      <button id="btnD" type="submit">Demo</button>
                      <button id="btnT" type="submit">Tester Verif</button> 
                   </div> 
                </div> 
                 <img id="verifimg" src="/verif.PNG" alt="" /> 
                 </div>
              </div>
            <div>
          </div>
          <div className='contentVL'>
            <h2>Cas d'usage </h2>
            <br />
             
              <div className='usecases'  >
                <div className="case1">
                  <img  className="imgU"  src="/diplome.png" alt="" />
                  <p>Diplômes et certificats académiques</p>
                </div>

                <div className="case2">
                  <img className="imgUX" src="/doc.png" alt="" />
                  <p>Documents administratifs officiels</p>
                </div>
              </div>
              <div className='usecases'  >
                <div className="case3">
                <img className="imgU" src="/form.png" alt="" />
                <p>Certificats de formation professionnelle</p>
                </div> 
                <div className="case4">
                <img className="imgUY" src="/attestation.png" alt="" />
                <p>Attestations et qualifications</p></div>
              </div>
           
          </div>
         
    </div>
  );
}

export default Verif