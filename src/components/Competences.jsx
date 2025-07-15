import React, { useEffect, useRef } from 'react'
import '../cssFiles/Competences.css'
// import { useNavigate } from 'react-router-dom';

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faArrowUpRight } from '@fortawesome/free-solid-svg-icons';

 
  // const scroller=document.querySelector('.scroller');
  // let scroll_item=document.querySelectorAll('.scroll-item');
  // function updateActiveCard(){
  //   const centerX=scroller.offsetWidth/2;
  //   let closest=null;
  //   let minDistance=Infinity;

  //   scroll_items.forEach(scroll_item=>{
       
  //      const box= scroll_item.getBoundingClientRect();
  //      const ScrollItemCenterX=box.left+box.width/2;
  //      const distance=Math.abs(ScrollItemCenterX-centerX);
       
  //      if (distance<minDistance){
  //       minDistance=distance;
  //       closest=scroll_item;
  //      } 
  //   });

  // scroll_items.forEach(scroll_item=>{
  //   scroll_item.classList.remove('active');
  // });
  //   if (closest){
  //     closest.classList.add('active');
  //   }
  // }
  //  scroller.addEventListener('scroll',()=>{
  //   requestAnimationFrame(updateActiveCard);
  // });
 
  // //the navigation to another browser
  // scroll_items.forEach(scroll_item=>{
  //   scroll_item.addEventListener('click',()=>{
  //     if (scroll_item.classList.contains('active')){
  //       const url=scroll_item.getAttribute('data-url');
  //       if(url){window.location.href=url;}
  //     }
  //  });
  // });
  // updateActiveCard() ;
function Competences() {
  // const navigate = useNavigate();
  const scrollerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const container = containerRef.current;

    if (!scroller || !container) return;

    // Duplicate scroll items to create loop illusion
    // Clone nodes properly and append with a "clone" class
      const items = Array.from(container.children);
      items.forEach(item => {
        const clone = item.cloneNode(true);
        clone.classList.add('clone'); // mark clone
        container.appendChild(clone);
      });


    const scrollItems = container.querySelectorAll('.scroll-item');

    function updateActiveCard() {
      const centerX = scroller.offsetWidth / 2;
      let closest = null;
      let minDistance = Infinity;

      scrollItems.forEach(item => {
        const box = item.getBoundingClientRect();
        const itemCenter = box.left + box.width / 2;
        const distance = Math.abs(itemCenter - centerX);
        if (distance < minDistance) {
          minDistance = distance;
          closest = item;
        }
      });

      scrollItems.forEach(item => item.classList.remove('active'));
      if (closest) closest.classList.add('active');
    }

    scroller.addEventListener('scroll', () => {
      requestAnimationFrame(updateActiveCard);

      // Reset scroll when reaching halfway
      if (scroller.scrollLeft >= container.scrollWidth / 2) {
        scroller.scrollLeft = 0;
      }
    });

    scrollItems.forEach(item => {
      item.addEventListener('click', () => {
        if (item.classList.contains('active')) {
          const url = item.getAttribute('data-url');
           if (url) navigate(url);
        }
      });
    });

    // Initial call
    updateActiveCard();
  }, []);

  return (

    <div className='section' id="competence">
      <div className='text'>
        <h2>Nos compétences</h2>
        <p>Une expertise technique complète pour répondre à tous vos défis technologiques</p>
      </div>
      <div className="scroller" ref={scrollerRef}>
        <div className="scroll-container" ref={containerRef}>
         
          <div className="scroll-item" data-url="#1"> 
            <div className='scrollerContent'>
              <img id="webImg"  src="blockchain.png" alt="" />
              <p id="Title">Blockchain</p>
              <p id="Descrp">Développement de solutions décentralisées et systèmes d'authentification sécurisés </p>
            </div>
          </div>
          <div className="scroll-item" data-url="#2"> 
             <div className='scrollerContent'>
                <img id="webImg"  src="AI.png" alt="" />
                <p id="Title">Intelligence Artificielle</p>
                <p id="Descrp">Solutions IA personnalisées, machine learning et traitement de données avancé</p>
             </div>
          </div>
          <div className="scroll-item" data-url="#3"> 
            <div className='scrollerContent'>
                <img id="webImg"  src="Robo.png" alt="" />
                <p id="Title">Intégration Robotique</p>
                <p id="Descrp">Systèmes automatisés et intégration de solutions robotiques intelligentes</p>
             </div>
          </div>        
          <div className="scroll-item" data-url="#5">
            <div className='scrollerContent'>
              <img id="webImg"  src="web.png" alt="" />
              <p id="Title">Développement Web (MERN Stack)</p>
              <p id="Descrp">Sites web performants, backends robustes, UI réactives et applications sur mesure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );


  
  
 
}

export default Competences
