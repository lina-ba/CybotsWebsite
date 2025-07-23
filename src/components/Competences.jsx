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

    // Track only original items before cloning
    originalItems.current = Array.from(container.children);

    // Duplicate items for infinite scroll effect
    originalItems.current.forEach(item => {
      const clone = item.cloneNode(true);
      clone.classList.add('clone');
      container.appendChild(clone);
    });

    const allScrollItems = container.querySelectorAll('.scroll-item');

    function updateActiveCard() {
      const centerX = scroller.offsetWidth / 2;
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
    }

    scroller.addEventListener('scroll', () => {
      requestAnimationFrame(updateActiveCard);

      if (scroller.scrollLeft >= container.scrollWidth / 2) {
        scroller.scrollLeft = 0;
      }
    });

    allScrollItems.forEach(item => {
      item.addEventListener('click', () => {
        if (!item.classList.contains('active')) return;

        const url = item.getAttribute('data-url');

        // 👉 Compare against the last ORIGINAL item only
        const lastOriginal = originalItems.current[originalItems.current.length - 1];
        const isLastOriginal = item === lastOriginal;

        if (isLastOriginal) {
          scroller.scrollTo({ left: 0, behavior: 'smooth' });
        } else if (url) {
          window.location.href = url;
        }
      });
    });

    updateActiveCard();
  }, []);

  const scrollByAmount = 300;

  const scrollLeft = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({ left: -scrollByAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({ left: scrollByAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="section" id="competence">
      <div className="text">
        <h2>Nos compétences</h2>
        <p>Une expertise technique complète pour répondre à tous vos défis technologiques</p>
      </div>

      <div className="scroller-wrapper">
        <button className="arrow left" onClick={scrollLeft}>
          <FaChevronLeft />
        </button>

        <div className="scroller" ref={scrollerRef}>
          <div className="scroll-container" ref={containerRef}>
            <div className="scroll-item" data-url="#1">
              <div className="scrollerContent">
                <img id="webImg" src="blockchain.png" alt="Blockchain" />
                <p id="Title">Blockchain</p>
                <p id="Descrp">Développement de solutions décentralisées et systèmes d'authentification sécurisés</p>
              </div>
            </div>
            <div className="scroll-item" data-url="#2">
              <div className="scrollerContent">
                <img id="webImg" src="AI.png" alt="IA" />
                <p id="Title">Intelligence Artificielle</p>
                <p id="Descrp">Solutions IA personnalisées, machine learning et traitement de données avancé</p>
              </div>
            </div>
            <div className="scroll-item" data-url="#3">
              <div className="scrollerContent">
                <img id="webImg" src="Robo.png" alt="Robotique" />
                <p id="Title">Intégration Robotique</p>
                <p id="Descrp">Systèmes automatisés et intégration de solutions robotiques intelligentes</p>
              </div>
            </div>
            <div className="scroll-item" data-url="#4">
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
