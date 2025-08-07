import React,{ useEffect, useState } from 'react'
import '../cssFiles/NavBar.css'
function NavBar() {
   
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);  

  const handleMenuToggle = () => {
    setMenuOpen(!menuOpen);
  };
useEffect(() => {
  const sections = document.querySelectorAll('.lightSection');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const anyVisible = entries.some(entry => entry.isIntersecting);
      setLightMode(anyVisible);
    },
    { threshold: 0.5 }
  );

  sections.forEach(section => observer.observe(section));

  return () => observer.disconnect();
}, []);

//   const scrollToSection = (id) => {
//   const element = document.getElementById(id);
//   if (element) {
//     element.scrollIntoView({ behavior: 'smooth' });
//     setMenuOpen(false); // close menu after click
//   }
// };


   
    
  
  return (
      <div className= 'navbar'>
      {/* <img className='logo' src={lightMode ? "darkLog.png":"LogoWhite.png"} alt="" /> */}
      <img className='logo' src=  "LogoWhite.png"  alt="" />
      <div className="hamburger" id="hamburger" onClick={handleMenuToggle}>
           ☰
      </div>
        <div className={`menu ${menuOpen ? 'active' : ''}`}>
            {/* i could've used <a> </a> but i choose this method instead */}
              <p style={{fontWeight:"bold"}} onClick={()=> document.getElementById('homepage').scrollIntoView({behavior:'smooth'})}>Acceuil</p>  
              <p id="prop" style={{fontWeight:"bold"}} onClick={()=>document.getElementById('propos').scrollIntoView({behavior:'smooth'})}>À propos</p>   
              <p  style={{fontWeight:"bold"}} onClick={()=>document.getElementById("competence").scrollIntoView({behavior:"smooth"})}>Compétences</p>
              <p style={{fontWeight:"bold"}}  onClick={()=>document.getElementById("produits").scrollIntoView({behavior:"smooth"})}>Produit</p> 
              <p  style={{fontWeight:"bold"}} onClick={()=>document.getElementById("contact").scrollIntoView({behavior:"smooth"})} >Contact </p>
          </div>
      </div>   
 
  )
}

export default NavBar


// Callback function triggered when intersection status changes
// ([entry]) => setLightMode(entry.isIntersecting),Set lightMode to true if the section is in view
// Start observing the target section observer.observe(section);
// []);  Empty dependency array means this effect runs once after mount