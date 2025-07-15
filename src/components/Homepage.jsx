import React from 'react'
import '../cssFiles/Homepage.css'
function Homepage() {
  return (
    <div className="section" id='homepage'>
       <div className="wave">
        <img id="waveImg" src="wave.png" alt="" />
      </div>
      <div className='content'>
        <h1 id='cybots'>CYBOTS</h1>
        <h1 id='future'>INNOVATE  <span> THE FUTURE </span></h1>
        <p id='text'>Avec CYBOTS, donnez vie à vos projets grâce à notre expertise en développement web, intelligence artificielle et blockchain.</p>
        <button id="dec"> Découvrir Cybots </button>
      </div>
     
      
    </div>
  )
}

export default Homepage
 