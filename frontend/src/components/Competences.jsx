import React, { useEffect, useRef } from 'react';
import '../cssFiles/Competences.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function Competences() {
  const scrollerRef = useRef(null);
  const containerRef = useRef(null);
  const originalItems = useRef([]);

  useEffect(() => {
  const scroller = scrollerRef.current;
  const container = containerRef.current;

  if (!scroller || !container) return;

  originalItems.current = Array.from(container.children).filter(
    item => !item.classList.contains('clone')
  );

  // Clone items both before and after original list
  originalItems.current.forEach(item => {
    const cloneAfter = item.cloneNode(true);
    cloneAfter.classList.add('clone');
    container.appendChild(cloneAfter);

    const cloneBefore = item.cloneNode(true);
    cloneBefore.classList.add('clone');
    container.insertBefore(cloneBefore, container.firstChild);
  });

   
  requestAnimationFrame(() => {
    const itemWidth = originalItems.current[0].offsetWidth + 50; // 50 =   gap
    scroller.scrollLeft = itemWidth * originalItems.current.length;
  });

  const handleScroll = () => {
    const itemWidth = originalItems.current[0].offsetWidth + 50; // Adjust for .scroll-container gap
    const totalOriginal = itemWidth * originalItems.current.length;

    if (scroller.scrollLeft <= 0) {
      scroller.scrollLeft = totalOriginal;
    } else if (scroller.scrollLeft >= totalOriginal * 2) {
      scroller.scrollLeft = totalOriginal;
    }

    requestAnimationFrame(updateActiveCard);
  };

  const allScrollItems = container.querySelectorAll('.scroll-item');

  const updateActiveCard = () => {
    const centerX = scroller.offsetLeft + scroller.offsetWidth / 2;
    let closest = null;
    let minDistance = Infinity;

    allScrollItems.forEach(item => {
      const box = item.getBoundingClientRect();
      const itemCenter = box.left + box.width / 2;
      const distance = Math.abs(itemCenter - centerX);
      if (distance < minDistance) {
        minDistance = distance;
        closest = item;
      }
    });

    allScrollItems.forEach(item => item.classList.remove('active'));
    if (closest) closest.classList.add('active');
  };

  scroller.addEventListener('scroll', handleScroll);
  updateActiveCard();

  return () => {
    scroller.removeEventListener('scroll', handleScroll);
  };
}, []);
  const scrollByAmount = 300;

const scrollLeft = () => {
  const scroller = scrollerRef.current;
  if (!scroller) return;
  scroller.scrollBy({ left: -scrollByAmount, behavior: 'smooth' });
};

const scrollRight = () => {
  const scroller = scrollerRef.current;
  if (!scroller) return;
  scroller.scrollBy({ left: scrollByAmount, behavior: 'smooth' });
};


  return (
    <div className="section" id="competence">
      <div className="text">
        <h2 style={{color:"white"}}>Nos compétences</h2>
        <p style={{fontSize:"1.3rem", color:"white"}}>Une expertise technique complète pour répondre à tous vos défis technologiques</p>
      </div>

      <div className="scroller-wrapper">
        <button className="arrow left" onClick={scrollLeft}>
          <FaChevronLeft />
        </button>

        <div className="scroller" ref={scrollerRef}>
          <div className="scroll-container" ref={containerRef}>
            <div className="scroll-item" id="blockchain" data-url="#1">
              <div className="scrollerContent">
                <img id="webImg" src="blockchain.png" alt="Blockchain" />
                <p id="Title">Blockchain</p>
                <p id="Descrp">Développement de solutions décentralisées et systèmes d'authentification sécurisés</p>
              </div>
            </div>
            <div className="scroll-item" id="ai" data-url="#2">
              <div className="scrollerContent">
                <img id="webImg" src="AI.png" alt="IA" />
                <p id="Title">Intelligence Artificielle</p>
                <p id="Descrp">Solutions IA personnalisées, machine learning et traitement de données avancé</p>
              </div>
            </div>
            <div className="scroll-item" id="robotique" data-url="#3">
              <div className="scrollerContent">
                <img id="webImg" src="Robo.png" alt="Robotique" />
                <p id="Title">Intégration Robotique</p>
                <p id="Descrp">Systèmes automatisés et intégration de solutions robotiques intelligentes</p>
              </div>
            </div>
            <div className="scroll-item" id="web"  data-url="#4">
              <div className="scrollerContent">
                <img id="webImg" src="web.png" alt="Web" />
                <p id="Title">Développement Web (MERN Stack)</p>
                <p id="Descrp">Sites web performants, backends robustes, UI réactives et applications sur mesure</p>
              </div>
            </div>
          </div>
        </div>

        <button className="arrow right" onClick={scrollRight}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default Competences;
