const express = require("express");

const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.get("/", (req, res) => {
  return res.json("From backend side");
});

app.post("/client", (req, res) => {
  const { prenom, nom, email, sujet, message } = req.body;

  // Configuration du transporteur
  const transporter = nodemailer.createTransport({
    host: 'smtp.ionos.fr',
    port: 465,
    secure: true, // SSL
    auth: {
      user: 'centre-op-robots1@audassia.com',        
      pass: 'centre-op-robots1:190365&'          
    }
  });

  // Contenu de l'email
  const mailOptions = {
    from: 'centre-op-robots1@audassia.com',
    to: 'rkhadaier@gmail.com',                           // Fixed receiver
    replyTo: email,  //Allows replying directly to the person who submitted the form          
    subject: `Nouveau message : ${sujet}`,
    html: `
      <h3>Vous avez reçu un message depuis le formulaire</h3>
      <p><strong>Nom :</strong> ${nom}</p>
      <p><strong>Prénom :</strong> ${prenom}</p>
      <p><strong>Email :</strong> ${email}</p>
      <p><strong>Sujet :</strong> ${sujet}</p>
      <p><strong>Message :</strong><br/>${message}</p>
    `
  };


  
  // Envoi de l'email
  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.error("Erreur d'envoi :", err);
      return res.status(500).json({ error: "Échec de l'envoi du message" });
    }
    return res.status(200).json({ message: "Message envoyé avec succès !" });
  });
});

app.listen(8081, () => {
  console.log("listening on port 8081");
});
