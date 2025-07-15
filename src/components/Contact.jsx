import React from 'react'
import '../cssFiles/Contact.css'
function Contact() {
  return (
    <div className='section' id="contact">
        <div className='textC'>
          <h2>Contactez-nous</h2>
          <p>Prêt à transformer vos idées en solutions technologiques innovantes ?  </p>
        </div>
        <div className='container'>
            <div className='box'>
              <p>Information de contact</p>
              <p>Email </p>
              <p>contact@cybots.com</p>
              <p>Telephone</p>
              <p>Linkedin</p>
              <p>linkedin.com/company/cybots</p>
              <p>Localisation</p>
              <p>Hammam sousse,sousse</p>
            </div>
            <div className="inputs">
              <div className='alignedBoxes'>
                <div>
                  <label htmlFor="">Prénom</label>
                  <input type="text" />
                </div>
                <div> 
                  <label htmlFor="">Nom</label>
                  <input type="text" />
                </div>
      

              </div>

                <div className='alignedBoxes'>
                 <div>
                    <label htmlFor="">Email</label>
                    <input type="text" />
                 </div>
                 <div>
                    <label htmlFor="">Sujet</label>
                    <input type="text" />
                 </div>
              </div>
              <div>
                  <label htmlFor="">Message</label>
                  <textarea  placeholder='Écrivez votre message' type="text" />
              </div>
              <button id="msg">Envoyer le message</button>
            </div>
      </div>
      {/* <div className='footer'>

      </div> */}
    </div>
  )
}

export default Contact
