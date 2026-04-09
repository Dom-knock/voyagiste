
// 1. ON CIBLE LE FORMULAIRE
const formulaire = document.getElementById("formulaire-reservation");


// 2. ON ECOUTE L'ENVOI DU FORMULAIRE
formulaire.addEventListener("submit", function (event) {

  // On bloque l'envoi automatique du formulaire
  event.preventDefault();
//efface toutes les erreurs
   effacerErreurs();

    //on lances les validation
   let infosPersoValides = validerInformationsPersonnelles();
   let infosSejourValides = validerInformationsSejour();

  // On lance la vérification
  if (infosPersoValides && infosSejourValides) {
    const total = calculerMontantTotal();
    afficherResumeComplet(total);
  } 
});


// 3. FONCTION PRINCIPALE DE VALIDATION

function validerInformationsPersonnelles() {

  // On suppose que tout est correct au départ
  let estValide = true;


  // VALIDATION DU NOM COMPLET
  const nomComplet = document.getElementById("nom-complet").value.trim();

  if (nomComplet.length < 2) {
    afficherErreur("nom-complet", "Le nom complet doit contenir au moins 2 caractères.");
    estValide = false;
  }


  // VALIDATION DE L'ADRESSE
  const adresse = document.getElementById("adresse").value.trim();

  if (adresse.length < 5) {
    afficherErreur("adresse", "L'adresse doit contenir au moins 5 caractères.");
    estValide = false;
  }

  // VALIDATION DE L'EMAIL
  const email = document.getElementById("email").value.trim();

  // Expression régulière pour vérifier le format de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    afficherErreur("email", "Veuillez entrer une adresse email valide.");
    estValide = false;
  }

  // VALIDATION DU TELEPHONE

  const telephone = document.getElementById("telephone").value.trim();

  // Expression régulière pour un numéro simple
  const telephoneRegex = /^(\+?\d{1,3}[-.\s]?)?\d{9,12}$/;

  if (!telephoneRegex.test(telephone)) {
    afficherErreur("telephone", "Veuillez entrer un numéro de téléphone valide.");
    estValide = false;
  }

  // On renvoie le verdict final
  return estValide;
}


// 4. FONCTION POUR AFFICHER UNE ERREUR
function afficherErreur(id, message) {

  // On construit l'id du span d'erreur
  // exemple : "email" devient "email-erreur"
  const zoneErreur = document.getElementById(id + "-erreur");

  // On écrit le message
  zoneErreur.textContent = message;
}


// 5. FONCTION POUR EFFACER LES ERREURS
function effacerErreurs() {

  // On récupère tous les spans d'erreur
  const erreurs = document.querySelectorAll(".message-erreur");

  // On vide chaque span
  erreurs.forEach(function (erreur) {
    erreur.textContent = "";
  });
}
//////////////////////////////APPARTEMENT OU MAISON ///////////////////////////////////
//6. ON CIBLE LE LOGEMENT A CHOISIR
const typeLogement = document.getElementById("type-logement");
const optionMaison = document.getElementById("option-maison");
const optionAppartement = document.getElementById("option-appartement");


//7. CHARGEMENT DE LA PAGE

//on cache les 2 bloc au départ
optionMaison.style.display = "none";
optionAppartement.style.display = "none";

//8.AFFICHAGE DES OPTIONS CHOIX ENTRE MAISON ET APPARTEMENT//
typeLogement.addEventListener("change", function(){
    //choix maison
    if (typeLogement.value === "maison") {
        optionMaison.style.display = "block";
        optionAppartement.style.display = "none"
    }
    //choix appartement
    else if (typeLogement.value === "appartement") {
        optionMaison.style.display = "none";
        optionAppartement.style.display = "block"
    }
    //sinon rien
    else {
        optionMaison.style.display = "none";
        optionAppartement.style.display = "none"
    }
});

//////////////////////////////INFORMATION SEJOUR ///////////////////////////////////

//9. VALIDATION DES INFORMATION
    function validerInformationsSejour(){
        //on dit que tout est bon au depart
        let estValide = true;

        //nombre de personne
        const nombrePersonnes = document.getElementById("nombre-personnes").value;
        //champs vide
        if (nombrePersonnes === "") {
            afficherErreur("nombre-personnes", "Veuillez indiquez le nombre de personnes");
            estValide = false;
        }
        //mauvaise valeur
        else if (nombrePersonnes < 1 || nombrePersonnes >10){
            afficherErreur("nombre-personnes", "le nombre de personnes doit etre compris entre 1 et 10");
            estValide = false;
        }

        //date d'arrivee
        const dateArrive = document.getElementById("date-arrive").value;
        if (dateArrive === "") {
            afficherErreur("date-arrive", "Veuillez choisir une date d'arrivée");
            estValide = false;
        }

        //date de depart
        const dateDepart = document.getElementById("date-depart").value;
        if (dateDepart === "") {
            afficherErreur("date-depart", "Veuillez choisir une date de depart");
            estValide = false;
        }

         if (dateArrive !== "" && dateDepart !== "") {

    // On transforme les textes en vraies dates
    const arrivee = new Date(dateArrive);
    const depart = new Date(dateDepart);

    // La date de départ doit être après la date d'arrivée
    if (depart <= arrivee) {
      afficherErreur("date-depart", "La date de départ doit être après la date d'arrivée.");
      estValide = false;
    }
  }

        return estValide;
    }
////////////////////////////// SERVICES SUPLEMENTAIRE ///////////////////////////////////
//10.ON CIBLE LES SERVICES SUPLEMENTAIRES
    const petitDejeuner = document.getElementById("petit-dejeuner");
    const blocRegimeAlimentaire = document.getElementById("bloc-regime-alimentaire");

//11. au chargement de la page
blocRegimeAlimentaire.style.display = "none";

//afichage regime alimentaire
petitDejeuner.addEventListener("change", function() {

    //si coche
    if (petitDejeuner.checked) {
        blocRegimeAlimentaire.style.display = "block";
    }else {
        blocRegimeAlimentaire.style.display = "none";
    }
});

////////////////////////////////////// CALCUL TOTAL////////////////////////////////////////////

//14.on fait le calcul total avec (logement,nbr personnes, arrivee/depart, option)
function calculerMontantTotal() {
    //on recupere les données(logement,nbr personnes, arrivee/depart, option)
    const typeLogement = document.getElementById("type-logement").value;
    const nombrePersonnes = Number(document.getElementById("nombre-personnes").value);
    const dateArrive = document.getElementById("date-arrive").value;
    const dateDepart = document.getElementById("date-depart").value;

    const chauffeur = document.getElementById("chauffeur");
    const petitDejeuner = document.getElementById("petit-dejeuner");
    const guide = document.getElementById("guide");

    
    
    //calcul du nbr de nuit
    const arrivee = new Date(dateArrive);
    const depart = new Date(dateDepart);

    const oneDay = 24 * 60 * 60 * 1000;
    const nights = Math.round((depart - arrivee) / oneDay);

    //on demarre le total a zero
    let total = 0;

    //ajouter le prix du logement
  if (typeLogement === "maison") {
    total += 200 * nights;
  }

  else if (typeLogement === "appartement") {
    total += 100 * nights;
  }

  //ajouter le prix du chauffeur
 if (chauffeur.checked) {
    total += 11 * nights;
  }

   //ajouter le prix du petit dejeuner
 if (petitDejeuner.checked) {
    total += 11 * nights;
  }

   //ajouter le prix du guide
 if (guide.checked) {
    total += 11 * nights;
  }
  return total;
}

//14. afficher le resumé complet

function afficherResumeComplet(total) {
    //on cible a zone resumé
    const resume = document.getElementById("resume");

    const nomComplet = document.getElementById("nom-complet").value;
    const adresse = document.getElementById("adresse").value;
    const email = document.getElementById("email").value;
    const telephone = document.getElementById("telephone").value;

    const typeLogement = document.getElementById("type-logement").value;
    const nombrePersonnes = document.getElementById("nombre-personne").value;
    const dateArrive = document.getElementById("date-arrive").value;
    const dateDepart = document.getElementById("depart").value;
    
    const chauffeur = document.getElementById("chauffeur").checked;
    const petitDejeuner = document.getElementById("petit-dejeuner").checked;
    const guide = document.getElementById("guide").checked;

    // texte logement
    let logementText = "";
    if (typeLogement === "maison") {
        logementText = "Maison";
    }else if (typeLogement === "appartement") {
        logementText = "Appartement";
    }

    //texte des services 
    let servicesChoisis = [];

    if (chauffeur) {
        servicesChoisis.push("chauffeur");
    }

    if (petitDejeuner) {
        servicesChoisis.push("petit dejeuner");
    }

    if (guide) {
        servicesChoisis.push("guide");
    }

    let servicesTexte = "";

    if (servicesChoisis.length === 0) {
        servicesTexte = servicesChoisis.join(",");
    }

    //calcule de la duree du sejour
    const arrivee = new Date(dateArrive);
    const depart = new Date(dateDepart);

    const oneDay = 24 * 60 * 60 * 1000;
    const nights = Math.round((depart - arrivee) / oneDay);

//////  affichage du resume ///////
    resume.innerHTML = `
    <h3>Résumé de votre reservation</h3>
    <p>Nom complet : ${nomComplet}</p>
    <p>Adresse : ${adresse}</p>
    <p>Email : ${email}</p>
    <p>Telephone : ${telephone}</p>
    <p>Type de logement : ${logementText}</p>
    <p>Nombre de personnes : ${nombrePersonnes}</p>
    <p>Date d'arrivée : ${dateArrive}</p>
    <p>Date de départ : ${dateDepart}</p>
    <p>Durée du séjour: ${nights}</p>
    <p>Services choisis: ${servicesTexte}</p>
    <p>Montant Total: ${total} €</p>
    
    `

}
