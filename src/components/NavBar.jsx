import React,{ useEffect, useState } from 'react'
import '../cssFiles/NavBar.css'
function NavBar() {
  const [lightMode,setLightMode]= useState(false);
  const [activeSection,setActiveSection]=useState('');
useEffect(() => {
  const sections = document.querySelectorAll(".section");
  if (sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActiveSection(visible[0].target.id);
      }

      const light = visible.some(entry =>
        entry.target.classList.contains('lightSection')
      );
      setLightMode(light);
    },
    {
      threshold: 0,
      rootMargin: "0px 0px 0px 0px"
    }
  );

  sections.forEach(sec => observer.observe(sec));
  return () => observer.disconnect();
}, []);


    
  
  return (
      <div className={`navbar ${lightMode ? 'light' : ''}`}>
          <img className='logo' src={lightMode ? "darkLog.png":"LogoWhite.png"} alt="" />
          <div className="hamburger" id="hamburger">
            ☰
          </div>
          <div className="menu">
              <p className={activeSection === 'homepage'? 'active':''}>Acceuil</p>  
              <p className={activeSection === 'propos'? 'active':''}>À propos</p>   
              <p className={activeSection === 'competence'? 'active':''}>Compétences</p>
              <p className={activeSection === 'produits'? 'active':''}>Produit</p> 
              <p className={activeSection === 'contact'? 'active':''}>Contact </p>
          </div>
      </div>   
 
  )
}

export default NavBar


// Callback function triggered when intersection status changes
// ([entry]) => setLightMode(entry.isIntersecting),Set lightMode to true if the section is in view
// Start observing the target section observer.observe(section);
// []);  Empty dependency array means this effect runs once after mount