import React from 'react'
import '../cssFiles/Contact.css'
import { TfiEmail } from "react-icons/tfi";
import { BsTelephoneInbound } from "react-icons/bs";
import { CiLinkedin } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import '../App.css'
function Contact() {
  return (
    <div className='section' id="contact">
    
        <div className='textC'>
          <h2 style={{color:"white"}}>Contactez-nous</h2>
          <p style={{color:"white"}}>Prêt à transformer vos idées en solutions technologiques innovantes ?  </p>
        </div> 

        <div className='container'>
            <div className='box'>
              <h2 style={{ textAlign: "center", fontWeight: '400', fontSize:'1.3rem' }}>Information de contact</h2>
              
                <div className="contact-item">
                  <img className="icons" src="email.png" alt="" />
                  {/* <TfiEmail className="iconB"/> */}
                  <div className='text-group'>
                    <p  id="E" style={{ fontSize:'1.7rem' }}>Email </p>
                    <p  id="cont" style={{ fontSize:'1.2rem' }}>contact@cybots.com</p>
                  </div>
                </div>
                 <br /> 
                <div className="contact-item">
                  {/* <BsTelephoneInbound className="iconB"/> */}
                  <img className='icons2' src="phone.png" alt="" />
                  <div className='text-group'>
                    <p id="T"  style={{ fontSize:'1.7rem' }}>Telephone </p>
                    <p id="telph" style={{ fontSize:'1.2rem'  }}>23232323</p>
                  </div>
                </div>
                 <br />
 

                <div className="contact-item">
                  {/* <CiLinkedin className="iconB"/> */}
                  <img className="icons2" src="linkedin.png" alt="" />
                  <div className='text-group'>
                    <p id="L" style={{ fontSize:'1.7rem' }}>Linkedin</p>
                    <p  id="link" style={{ fontSize:'1.2rem' }}>linkedin.com/company/cybots</p>
                  </div>
                </div>
                 <br />
                
                <div className="contact-item">
                  {/* <CiLocationOn className="icon"/> */}
                  <img className='icons2' src="localisation.png" alt="" />
                  <div className='text-group'> 
                   
                    <p id="Lo" style={{ fontSize:'1.7rem' }}>Localisation</p>
                    <p id="loc"  style={{ fontSize:'1.2rem', paddingRight:'1rem' }}>Hammam sousse,sousse</p>
                  </div>
              </div>
        
            </div>

            <div className="inputs">
                <div className='alignedBoxes'>
                  <div>
                    <label htmlFor="">Prénom</label>
                    <input type="text" placeholder='Votre prénom' />
                  </div>
                  <div> 
                    <label htmlFor="">Nom</label>
                    <input type="text" placeholder='Votre nom'/>
                  </div>
                </div>

                  <div className='alignedBoxes'>
                    <div>
                        <label htmlFor="">Email</label>
                        <input type="email"  placeholder='Votre email'/>
                    </div>
                    <div>
                        <label htmlFor="">Sujet</label>
                        <input type="text" placeholder='Le sujet ' />
                    </div>
                </div>
                <div>
                    <label htmlFor="">Message</label><br />
                    <textarea  placeholder='Écrivez votre message' type="text" />
                </div>
                <button id="msgbtn">Envoyer le message</button>
            </div>
      </div>
     
    </div>
  )
}

export default Contact
