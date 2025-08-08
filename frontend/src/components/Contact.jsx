import React,{useEffect,useState} from 'react'
import '../cssFiles/Contact.css'
import { TfiEmail } from "react-icons/tfi";
import { BsTelephoneInbound } from "react-icons/bs";
import { CiLinkedin } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import '../App.css'
function Contact() {
  const [data,setData]=useState([]);
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });
  
  useEffect(()=>{
    fetch('http://localhost:8081/client')
    .then(res=>res.json())
    .then(data=>setData(data))
    .catch(err=>console.log(err));
  },[])
   const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
  e.preventDefault();

  fetch('http://localhost:8081/client', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
    .then(res => res.json())
    .then(result => {
      console.log(result);
      alert("Message envoyé avec succès !");
      // Réinitialiser le formulaire
      setFormData({
        prenom: '',
        nom: '',
        email: '',
        sujet: '',
        message: ''
      });
    })
    .catch(err => {
      console.error(err);
      alert("Erreur lors de l'envoi du message");
    });
};
  
  return (
    <div className='section' id="contact">
    
        <div className='textC'>
          <h2 style={{color:"white"}}>Contactez-nous</h2>
          <p style={{color:"white"}}>Prêt à transformer vos idées en solutions technologiques innovantes ?  </p>
        </div> 

        <div className='container'>
            <div className='box'>
                <h2 style={{ textAlign: "center", fontWeight: '400'  }}>Information de contact</h2>
              <div className='con'>
                <div className="contact-item">
                  <img className="icons" src="email.png" alt="" />
                  {/* <TfiEmail className="iconB"/> */}
                  <div className='text-group'>
                    <p  id="E" style={{ fontSize:'1.7rem' }}>Email </p>
                    <p  id="cont" style={{ fontSize:'1.2rem' }}>cybotstunisia@gmail.com</p>
                  </div>
                </div>
                 <br /> 
                <div className="contact-item">
                  {/* <BsTelephoneInbound className="iconB"/> */}
                  <img className='icons2' src="phone.png" alt="" />
                  <div className='text-group'>
                    <p id="T"  style={{ fontSize:'1.7rem' }}>Telephone </p>
                    <p id="telph" style={{ fontSize:'1.2rem'  }}>+21627364352</p>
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
            </div>
        <form className="inputs" onSubmit={handleSubmit}>
          <div className='alignedBoxes'>
            <div>
              <label>Prénom</label>
              <input type="text" name="prenom" required placeholder="Votre prénom" onChange={handleChange} value={formData.prenom} />
            </div>
            <div>
              <label>Nom</label>
              <input type="text" name="nom" required placeholder="Votre nom" onChange={handleChange} value={formData.nom}/>
            </div>
          </div>

          <div className='alignedBoxes'>
            <div>
              <label>Email</label>
              <input type="email" name="email" required placeholder="Votre email" onChange={handleChange} value={formData.email}/>
            </div>
            <div>
              <label>Sujet</label>
              <input type="text" name="sujet" required placeholder="Le sujet" onChange={handleChange} value={formData.sujet}/>
            </div>
          </div>

          <div>
            <label>Message</label><br />
            <textarea name="message" required placeholder="Écrivez votre message" onChange={handleChange} value={formData.message}/>
          </div>

          <button id="msgbtn" type="submit">Envoyer le message</button>
        </form>
      </div>
     
    </div>
  )
}

export default Contact
