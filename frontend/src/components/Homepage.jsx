import React from 'react'
import '../cssFiles/Homepage.css'
function Homepage() {
  return (
    <div className="section" id='homepage'>
       <div className='containerH'>
          <div className="wave">
            <img id="waveImg" src="wave.png" alt="" />
          </div>
          <div className='content'>
            <h1 id='cybots' style={{color:"white"}}>CYBOTS</h1>
            <h1 id='future' style={{color:"white"}}>INNOVATE  <span> THE FUTURE </span></h1>
            <p id='text' style={{color:"white"}}>Avec CYBOTS, donnez vie à vos projets grâce à notre expertise en développement web, intelligence artificielle et blockchain.</p>
            <button id="decbtn" style={{color:"white"}}> <a style={{textDecoration:"none"}} href="https://www.linkedin.com/company/cybots/posts/?feedView=all" target="_blank">Découvrir Cybots </a> </button>
          </div>
     </div>
      
    </div>
  )
}

export default Homepage
