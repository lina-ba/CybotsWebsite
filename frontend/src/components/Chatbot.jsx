
import React, { useState, useEffect } from 'react';
import '../cssFiles/Chatbot.css';

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const toggleChat = () => setOpen(!open);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const eyes = document.querySelectorAll('.eye');
      eyes.forEach((eye) => {
        const pupil = eye.querySelector('.pupil');
        const rect = eye.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const x = Math.cos(angle) * 5;
        const y = Math.sin(angle) * 5;
        pupil.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

 const predefinedAnswers = [
//   // Généralités sur CYBOTS
  {
    keywords: ["qu'est-ce que cybots", "qui êtes-vous", "à propos de cybots"],
    answer: "CYBOTS est une entreprise technologique spécialisée dans les solutions innovantes utilisant l'IA, la blockchain et le développement web moderne. Nous donnons vie à vos idées grâce à notre expertise.",
  },
  {
    keywords: ["que faites-vous", "quels services proposez-vous","competences"],
    answer: "Nous proposons du développement web (stack MERN), des solutions en intelligence artificielle, des systèmes blockchain et l’intégration robotique.",
  },
  {
    keywords: ["quelle est votre mission", "quel est votre objectif","but"],
    answer: "Notre mission est de transformer la manière dont les organisations gèrent l’authentification et la vérification de documents grâce aux technologies de pointe.",
  },

  // Valeurs et principes
  {
    keywords: ["quelles sont vos valeurs", "vos principes"],
    answer: "Nos valeurs sont l’innovation, la fiabilité et l’excellence. Nous visons à repousser les limites technologiques tout en garantissant la qualité et la sécurité.",
  },
  {
    keywords: ["que signifie l'innovation pour vous"],
    answer: "L’innovation signifie repousser constamment les limites de la technologie pour créer des solutions avancées.",
  },
  {
    keywords: ["que signifie la fiabilité"],
    answer: "La fiabilité, c’est créer des solutions sécurisées et performantes sur lesquelles vous pouvez compter.",
  },
  {
    keywords: ["que signifie l'excellence"],
    answer: "Nous visons l’excellence à chaque étape, de la conception à la livraison du projet.",
  },

  // Expertise technologique
  {
    keywords: ["quelle est votre stack de développement web", "quelles technologies utilisez-vous pour les sites web"],
    answer: "Nous utilisons la stack MERN (MongoDB, Express, React, Node.js) pour construire des sites web et applications web performants.",
  },
  {
    keywords: ["travaillez-vous avec l'ia", "utilisez-vous l'intelligence artificielle"],
    answer: "Oui, nous créons des solutions d’IA sur mesure, incluant l’apprentissage automatique et le traitement avancé des données.",
  },
  {
    keywords: ["utilisez-vous la blockchain", "services blockchain"],
    answer: "Oui, nous développons des solutions décentralisées et des systèmes d’authentification sécurisés utilisant la blockchain.",
  },
  {
    keywords: ["faites-vous de la robotique", "intégration robotique"],
    answer: "Oui, nous intégrons des systèmes robotiques intelligents et des technologies d’automatisation.",
  },

  // Produits et solutions
  {
    keywords: ["qu'est-ce que verif", "parlez-moi de verif"],
    answer: "Verif est notre solution d’authentification intelligente qui permet de vérifier instantanément les certificats ou documents officiels via un QR Code sécurisé.",
  },
  {
    keywords: ["avez-vous d'autres produits", "que proposez-vous d'autre"],
    answer: "D’autres produits innovants arrivent bientôt ! Restez à l’écoute ou contactez-nous pour plus d’infos.",
  },

  // Contact & localisation
  {
    keywords: ["comment vous contacter", "email", "numéro de téléphone", "linkedin"],
    answer: "Vous pouvez nous contacter à contact@cybots.com ou nous appeler au 23232323. Nous sommes aussi sur LinkedIn : linkedin.com/company/cybots.",
  },
  {
    keywords: ["où êtes-vous situés", "votre adresse"],
    answer: "Nous sommes situés à Hammam Sousse, Sousse, Tunisie.",
  },

  // Conversation amicale
  {
    keywords: ["bonjour", "salut", "hey","hi"],
    answer: "Bonjour ! Comment puis-je vous aider aujourd’hui ?",
  },
  {
    keywords: ["comment ça va", "ça va ?"],
    answer: "Je suis juste un bot, mais je fonctionne parfaitement. Comment puis-je vous aider ?",
  },
  {
    keywords: ["au revoir", "bye", "à bientôt"],
    answer: "Au revoir ! N'hésitez pas à nous contacter si vous avez d’autres questions.",
  },
    // Avantages et bénéfices
  {
    keywords: ["pourquoi utiliser verif", "avantages verif", "bénéfices verif"],
    answer: "✔ Pour lutter contre la fraude documentaire\n✔ Pour améliorer la crédibilité de votre établissement\n✔ Pour simplifier la vie de vos anciens élèves et recruteurs\n✔ Pour adopter une technologie innovante et transparente",
  },
  {
    keywords: ["bénéfices pour les recruteurs", "avantages recruteurs"],
    answer: "Ils peuvent vérifier l’authenticité d’un diplôme instantanément, sans paperasse ni appel à l’école. Un vrai gain de temps.",
  },

  // Tarification
  {
    keywords: ["combien ça coûte", "prix verif", "tarification"],
    answer: "Nous proposons plusieurs plans tarifaires adaptés à la taille de votre structure et au volume de certificats. Contactez-nous pour un devis personnalisé.",
  },
  {
    keywords: ["y a-t-il une version gratuite", "verif gratuit", "démo gratuite"],
    answer: "Oui ! Une démo gratuite est disponible pour tester la plateforme avec vos premiers certificats.",
  },

  // Sécurité et confidentialité
  {
    keywords: ["mes données sont-elles publiques", "confidentialité données", "sécurité données"],
    answer: "Non. Aucune donnée personnelle n’est stockée sur la blockchain. Seule une empreinte numérique (hash) du certificat y est inscrite.",
  },
  {
    keywords: ["est-ce conforme au rgpd", "rgpd verif"],
    answer: "Oui. Verif est conçu pour respecter les normes RGPD : les données personnelles ne sont ni exposées ni partagées sans votre consentement.",
  },
  {
    keywords: ["peut-on modifier un certificat", "modifier certificat", "changer un certificat"],
    answer: "Non. Une fois enregistré, le certificat est scellé cryptographiquement. S’il y a une erreur, un nouveau certificat peut être émis avec un nouveau hash.",
  },

  // Utilisation par l’utilisateur final
  {
    keywords: ["comment vérifier un certificat", "vérifier certificat", "authentifier certificat"],
    answer: "Il suffit de télécharger le document sur notre interface publique, ou de scanner le QR code intégré. La plateforme confirmera l’authenticité en quelques secondes.",
  },
  {
    keywords: ["faut-il un compte pour vérifier", "compte pour vérifier certificat", "vérification sans compte"],
    answer: "Non. La vérification est publique et ouverte à tous.",
  },

  // Conversion & engagement
  {
    keywords: ["je veux une démo", "comment demander une démo", "démo verif"],
    answer: "Clique simplement sur le bouton \"Demander une démo\", ou envoie “Démo” ici dans le chat, et notre équipe te recontactera très vite.",
  },
  {
    keywords: ["comment démarrer rapidement", "démarrer verif", "comment commencer"],
    answer: "Crée un compte en moins de 2 minutes, puis importe ton premier certificat ou essaie un exemple préchargé. On t’accompagne pas à pas.",
  },

 
];


  const similarity = (s1, s2) => {
    let longer = s1;
    let shorter = s2;
    if (s1.length < s2.length) {
      longer = s2;
      shorter = s1;
    }
    const longerLength = longer.length;
    if (longerLength === 0) return 1.0;
    return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
  };

  const editDistance = (s1, s2) => {
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();

    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
      let lastValue = i;
      for (let j = 0; j <= s2.length; j++) {
        if (i === 0) {
          costs[j] = j;
        } else if (j > 0) {
          let newValue = costs[j - 1];
          if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          }
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
      if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
  };

  const handleSend = () => {
    if (input.trim() === '') return;

    const userText = input.trim().toLowerCase();
    const userMsg = { text: input, sender: 'user' };

    let bestMatch = null;
    let highestScore = 0;

    for (let entry of predefinedAnswers) {
      for (let keyword of entry.keywords) {
        const keywordLower = keyword.toLowerCase();

        if (userText.includes(keywordLower) || keywordLower.includes(userText)) {
          bestMatch = entry;
          highestScore = 1;
          break;
        }

        const score = similarity(userText, keywordLower);
        if (score > highestScore) {
          highestScore = score;
          bestMatch = entry;
        }
      }
    }

    let botResponse = "Désolé, je ne comprends pas. Pouvez-vous reformuler ?";
    if (bestMatch && highestScore > 0.4) {
      botResponse = bestMatch.answer;
    }

    const botMsg = { text: botResponse, sender: 'bot' };
    setMessages([...messages, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="chatbot-container">
      {open && (
        <div className="chat-window">
          <div className="chat-header">Demande moi</div>
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tapez votre message..."
            />
            <button onClick={handleSend}>Envoyer</button>
          </div>
        </div>
      )}

      <div className="chat-icon" onClick={toggleChat}>
        <div className="face">
          <div className="eye"><div className="pupil"></div></div>
          <div className="eye"><div className="pupil"></div></div>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;

// import React, { useState } from 'react';
// import '../cssFiles/Chatbot.css';

// function Chatbot() {
//   const [open, setOpen] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState('');

//   const toggleChat = () => setOpen(!open);

//   const predefinedAnswers = [
// //   // Généralités sur CYBOTS
//   {
//     keywords: ["qu'est-ce que cybots", "qui êtes-vous", "à propos de cybots"],
//     answer: "CYBOTS est une entreprise technologique spécialisée dans les solutions innovantes utilisant l'IA, la blockchain et le développement web moderne. Nous donnons vie à vos idées grâce à notre expertise.",
//   },
//   {
//     keywords: ["que faites-vous", "quels services proposez-vous","competences"],
//     answer: "Nous proposons du développement web (stack MERN), des solutions en intelligence artificielle, des systèmes blockchain et l’intégration robotique.",
//   },
//   {
//     keywords: ["quelle est votre mission", "quel est votre objectif","but"],
//     answer: "Notre mission est de transformer la manière dont les organisations gèrent l’authentification et la vérification de documents grâce aux technologies de pointe.",
//   },

//   // Valeurs et principes
//   {
//     keywords: ["quelles sont vos valeurs", "vos principes"],
//     answer: "Nos valeurs sont l’innovation, la fiabilité et l’excellence. Nous visons à repousser les limites technologiques tout en garantissant la qualité et la sécurité.",
//   },
//   {
//     keywords: ["que signifie l'innovation pour vous"],
//     answer: "L’innovation signifie repousser constamment les limites de la technologie pour créer des solutions avancées.",
//   },
//   {
//     keywords: ["que signifie la fiabilité"],
//     answer: "La fiabilité, c’est créer des solutions sécurisées et performantes sur lesquelles vous pouvez compter.",
//   },
//   {
//     keywords: ["que signifie l'excellence"],
//     answer: "Nous visons l’excellence à chaque étape, de la conception à la livraison du projet.",
//   },

//   // Expertise technologique
//   {
//     keywords: ["quelle est votre stack de développement web", "quelles technologies utilisez-vous pour les sites web"],
//     answer: "Nous utilisons la stack MERN (MongoDB, Express, React, Node.js) pour construire des sites web et applications web performants.",
//   },
//   {
//     keywords: ["travaillez-vous avec l'ia", "utilisez-vous l'intelligence artificielle"],
//     answer: "Oui, nous créons des solutions d’IA sur mesure, incluant l’apprentissage automatique et le traitement avancé des données.",
//   },
//   {
//     keywords: ["utilisez-vous la blockchain", "services blockchain"],
//     answer: "Oui, nous développons des solutions décentralisées et des systèmes d’authentification sécurisés utilisant la blockchain.",
//   },
//   {
//     keywords: ["faites-vous de la robotique", "intégration robotique"],
//     answer: "Oui, nous intégrons des systèmes robotiques intelligents et des technologies d’automatisation.",
//   },

//   // Produits et solutions
//   {
//     keywords: ["qu'est-ce que verif", "parlez-moi de verif"],
//     answer: "Verif est notre solution d’authentification intelligente qui permet de vérifier instantanément les certificats ou documents officiels via un QR Code sécurisé.",
//   },
//   {
//     keywords: ["avez-vous d'autres produits", "que proposez-vous d'autre"],
//     answer: "D’autres produits innovants arrivent bientôt ! Restez à l’écoute ou contactez-nous pour plus d’infos.",
//   },

//   // Contact & localisation
//   {
//     keywords: ["comment vous contacter", "email", "numéro de téléphone", "linkedin"],
//     answer: "Vous pouvez nous contacter à contact@cybots.com ou nous appeler au 23232323. Nous sommes aussi sur LinkedIn : linkedin.com/company/cybots.",
//   },
//   {
//     keywords: ["où êtes-vous situés", "votre adresse"],
//     answer: "Nous sommes situés à Hammam Sousse, Sousse, Tunisie.",
//   },

//   // Conversation amicale
//   {
//     keywords: ["bonjour", "salut", "hey"],
//     answer: "Bonjour ! Comment puis-je vous aider aujourd’hui ?",
//   },
//   {
//     keywords: ["comment ça va", "ça va ?"],
//     answer: "Je suis juste un bot, mais je fonctionne parfaitement. Comment puis-je vous aider ?",
//   },
//   {
//     keywords: ["au revoir", "bye", "à bientôt"],
//     answer: "Au revoir ! N'hésitez pas à nous contacter si vous avez d’autres questions.",
//   },
//   // General About CYBOTS
//   {
//     keywords: ["what is cybots", "who are you", "about cybots"],
//     answer: "CYBOTS is a tech company specialized in innovative solutions using AI, blockchain, and modern web development. We bring your ideas to life with our expertise.",
//   },
//   {
//     keywords: ["what do you do", "what services do you offer"],
//     answer: "We offer web development (MERN Stack), artificial intelligence solutions, blockchain systems, and robotic integration.",
//   },
//   {
//     keywords: ["what is your mission", "what is your goal"],
//     answer: "Our mission is to transform how organizations handle authentication and document verification using cutting-edge technology.",
//   },

//   // Values and Principles
//   {
//     keywords: ["what are your values", "your principles"],
//     answer: "Our values are innovation, reliability, and excellence. We aim to push technology boundaries while ensuring top quality and security.",
//   },
//   {
//     keywords: ["what does innovation mean to you"],
//     answer: "Innovation means constantly pushing tech limits to create advanced solutions.",
//   },
//   {
//     keywords: ["what do you mean by reliability"],
//     answer: "Reliability means building secure, high-performance solutions you can trust.",
//   },
//   {
//     keywords: ["what do you mean by excellence"],
//     answer: "We aim for excellence from the design phase to delivery of each project.",
//   },

//   // Technological Expertise
//   {
//     keywords: ["what is your web development stack", "what tech do you use for websites"],
//     answer: "We use the MERN Stack (MongoDB, Express, React, Node.js) to build high-performance websites and web apps.",
//   },
//   {
//     keywords: ["do you work with ai", "do you use artificial intelligence"],
//     answer: "Yes, we create custom AI solutions, including machine learning and advanced data processing.",
//   },
//   {
//     keywords: ["do you use blockchain", "blockchain services"],
//     answer: "Yes, we develop decentralized solutions and secure authentication systems using blockchain.",
//   },
//   {
//     keywords: ["do you do robotics", "robotic integration"],
//     answer: "Yes, we integrate intelligent robotic systems and automation technologies.",
//   },

//   // Products and Solutions
//   {
//     keywords: ["what is verif", "tell me about verif"],
//     answer: "Verif is our smart authentication solution that instantly verifies certificates or official documents using a secure QR Code.",
//   },
//   {
//     keywords: ["do you have other products", "what else do you offer"],
//     answer: "More innovative products are coming soon! Stay tuned or contact us for more information.",
//   },

//   // Contact & Location
//   {
//     keywords: ["how can i contact you", "email", "phone number", "linkedin"],
//     answer: "You can reach us at contact@cybots.com or call us at 23232323. We're also on LinkedIn: linkedin.com/company/cybots.",
//   },
//   {
//     keywords: ["where are you located", "your address"],
//     answer: "We are located in Hammam Sousse, Sousse, Tunisia.",
//   },

//   // Friendly Conversation
//   {
//     keywords: ["hello","helloo","hellooo","hellooooo", "hi", "hey"],
//     answer: "Hi! How can I help you today?",
//   },
//   {
//     keywords: ["how are you", "how's it going"],
//     answer: "I'm just a bot, but I'm running smoothly. How can I assist you?",
//   },
//   {
//     keywords: ["bye", "goodbye", "see you"],
//     answer: "Goodbye! Feel free to reach out if you have more questions.",
//   },
// ];


//   const similarity = (s1, s2) => {
//     let longer = s1;
//     let shorter = s2;
//     if (s1.length < s2.length) {
//       longer = s2;
//       shorter = s1;
//     }
//     const longerLength = longer.length;
//     if (longerLength === 0) return 1.0;
//     return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
//   };

//   const editDistance = (s1, s2) => {
//     s1 = s1.toLowerCase();
//     s2 = s2.toLowerCase();

//     const costs = [];
//     for (let i = 0; i <= s1.length; i++) {
//       let lastValue = i;
//       for (let j = 0; j <= s2.length; j++) {
//         if (i === 0) {
//           costs[j] = j;
//         } else if (j > 0) {
//           let newValue = costs[j - 1];
//           if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
//             newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
//           }
//           costs[j - 1] = lastValue;
//           lastValue = newValue;
//         }
//       }
//       if (i > 0) costs[s2.length] = lastValue;
//     }
//     return costs[s2.length];
//   };

//   const handleSend = () => {
//   if (input.trim() === '') return;

//   const userText = input.trim().toLowerCase();
//   const userMsg = { text: input, sender: 'user' };

//   let bestMatch = null;
//   let highestScore = 0;

//   for (let entry of predefinedAnswers) {
//     for (let keyword of entry.keywords) {
//       const keywordLower = keyword.toLowerCase();

//       // Match if keyword is included in user text
//       if (userText.includes(keywordLower) || keywordLower.includes(userText)) {
//         bestMatch = entry;
//         highestScore = 1; // force best match
//         break;
//       }

//       // Otherwise, try fuzzy similarity
//       const score = similarity(userText, keywordLower);
//       if (score > highestScore) {
//         highestScore = score;
//         bestMatch = entry;
//       }
//     }
//   }

//   let botResponse = "Désolé, je ne comprends pas. Pouvez-vous reformuler ?";
//   if (bestMatch && highestScore > 0.4) { // relaxed threshold
//     botResponse = bestMatch.answer;
//   }

//   const botMsg = { text: botResponse, sender: 'bot' };
//   setMessages([...messages, userMsg, botMsg]);
//   setInput('');
// };


//   return (
//     <div className="chatbot-container">
//       {open && (
//         <div className="chat-window">
//           <div className="chat-header">Demande moi</div>
//           <div className="chat-messages">
//             {messages.map((msg, index) => (
//               <div key={index} className={`message ${msg.sender}`}>
//                 {msg.text}
//               </div>
//             ))}
//           </div>
//           <div className="chat-input">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === 'Enter' && handleSend()}
//               placeholder="Tapez votre message..."
//             />
//             <button onClick={handleSend}>Envoyer</button>
//           </div>
//         </div>
//       )}
//       <div className="chat-icon" onClick={toggleChat}>
//         💬
//       </div>
//     </div>
//   );
// }

// export default Chatbot;