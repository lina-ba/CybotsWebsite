import React from 'react'
import './Contact.css'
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
                <label htmlFor="">Prénom</label><br />
                <input type="text" />
                <label htmlFor="">Nom</label><br />
                <input type="text" /></div>
                <div className='alignedBoxes'>
                <label htmlFor="">Email</label>
                <input type="text" />
                <label htmlFor="">Sujet</label>
                <input type="text" />
              </div>
              <label htmlFor="">Message</label>
              <textarea  placeholder='Écrivez votre message' type="text" />
              <button>Envoyer le message</button>
            </div>
      </div>
      {/* <div className='footer'>

      </div> */}
    </div>
  )
}

export default Contact
