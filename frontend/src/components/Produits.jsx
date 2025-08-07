import '../cssFiles/Produits.css'
import { FaArrowRightLong } from "react-icons/fa6";
import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
function Produits () {
  // // the creation of the ref for the wrapper
  // const wrapperRef = useRef(null);//useRef() is a React hook that gives you a way to access the real DOM element and then in jsx you link it to an element by adding this on the tag ref={wrapperRef}
  // // i have to store the currently visible index
  // const [activeIndex,setActiveIndex]=useState(0);
  // //using a scroll event to track the index 
 
  // useEffect(()=>{//	Sets up the scroll listener after render, and cleans it up properly
  //   const wrapper=wrapperRef.current;
  //   const handleScroll=()=>{
  //     const scrollLeft=wrapper.scrollLeft;// scrollLeft it gives you the horizontal scroll position of an element in pixels.
  //     const itemWidth=wrapper.firstChild.offsetWidth +10;
  //     const index= Math.round(scrollLeft/itemWidth)
  //     setActiveIndex(index);
  //   };
  //   wrapper.addEventListener("scroll",handleScroll);
  //   return()=> wrapper.removeEventListener('scroll', handleScroll);
  // },[]);
    const wrapperRef = useRef(null);
  
// useEffect(() => {
//   const wrapper = wrapperRef.current;
//   if (wrapper && wrapper.children.length > 0) {
//     wrapper.scrollTo({ left: 0, behavior: 'smooth' });
//   }
// }, []);

  return (
     <div className="section white-section-produits lightSection"  id="produits" >
        <div className='containerP'>
           <div className='textP'>
              <h2>Nos produits</h2>
              <p>Découvrez la gamme de solutions innovantes développées par CYBOTS pour répondre à vos défis technologiques.</p>
            </div>
            <div className="wrapper">
               
              <Link to="/produit/verif" className="item" style={{ textDecoration: 'none', color: 'inherit' }}>
                <img className='verifImg' src="verif.PNG" alt="" /> 
                 <h3>Verif</h3>
                  <div className='contentP'><br />
                   <p>Verif est une solution d'authentification intelligente qui permet de vérifier des certificats ou documents officiels de manière instantanée grâce à un QR Code sécurisé.</p> 
                  <img id="arrowV" src="arrow.png" alt="" />
                  </div>
                </Link>
                {/* <FaArrowRightLong id="arrow"/>  */}
             
              <div className="item">à venir</div>
            </div>
            {/* <div className="dots">
                {Array.from({length:4}).map((_,index)=>(
                  <span
                    key={index}
                    className={`dot ${index === activeIndex ? 'active' : ''}`}
                  >
                  </span>
                ))}
                
            </div> */}
        
          </div>
      </div>
  )
}

export default Produits
