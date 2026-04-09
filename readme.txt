
//////////////////////////////////////////////////////////////
    Créer un formulaire de réservation dynamique et validé
/////////////////////////////////////////////////////////////

OBJECTIF

Vous allez créer un formulaire complet de réservation pour une agence devoyage. Ce formulaire doit :
S’adapter dynamiquement aux choix de l’utilisateur (logement, petitdéjeuner, etc.)

Vérifier tous les champs avec validation JavaScript
Afficher un résumé clair et calculer le montant total estimé

//////////////////////////////////////////////////////////////////////////
HTML    
# une section pour les clients(Nom complet, adresse, email, téléphone)
# une sectionpour les type de logement avec option (maison ou appart)
# Nombre de personnes, date d’arrivée, date de départ
# Services supplémentaires (chauffeur, petit-déjeuner, guide)
# Régime alimentaire uniquement si le petit-déjeuner est coché


//////////////////////////////////////////////////////////////////////////
JAVASCRIPT
# une section pour les clients(Nom complet, adresse, email, téléphone)
UTILISATEUR ==>remplit le formulaire==>JS ecoute les changements==>affichage(displayblock/none)==>clique sur envoyer==>preventDefault()
==>validation
==>erreur affiché sous le champs
==>ok=>resume et prix
/////////////////////////////////////////////////////////////////////////
# une sectionpour les type de logement avec option (maison ou appart)
select type de logement==>chargement==>JS lit la veleur
if   si c'est la maison ?==> afficher option maison
ELSE IF  sinon si c'est l' appartement ?==> afficher option appartement
ELSE  sinon rien==>cacher tout
/////////////////////////////////////////////////////////////////////////
# Nombre de personnes, date d’arrivée, date de départ
entre 1 et 10 personnes /dates obligatoire/date de depart et d'arrivee
utilisateur==>recupere les 3 champs==>date arrive remplit==>date de depart remplit==> depart > arrivee
==>validation
==>erreur affiché sous le champs
==>ok=>valdation réussi
IF si il n'y a pas de champs remplit erreur renvoie faux
ELSE IF sinon si le nombre de personnes est inferieur a 1 OU superieur erreur renvoie faux

comparaison des dates
SI la date d'arrivee est DIFFERENTE(!==) ET (&&) depart DIFFERENTE(!==)

////////////////////////////////////////////////////////////////////////////
# Services supplémentaires (chauffeur, petit-déjeuner, guide)
SI petit dejeuner est coche==>afficher le bloc regime alimentaire
SINON==> cacher bloc-regime-alimentaire
checkbox petit dejeuner==>changement
==>coché ?
==> oui==>afficher bloc regime
==> non==>laisser cacher bloque regime

///////////////////////////////////////////////////////////////////////////
CALCUL TOTAL
calculer la nuit==>partir de zero==>ajouter le logement==>ajouter les services coché==>retourner le total
faire une fonction et reunir le type de logement+nombre de personne+date depart et arrivé les services

///////////////////////////////////////////////////////////////////////////
Afficher dans la page le resumé
submit==>validation==>calcul total==>recuperation des infos==>affichage dans resume 
on garde calculerMontantTotal et on ajoute une nouvelle fonction afficherResumeComplet(total)
on reprend toutes les donnees qu l'on passe en value et on fait un checked sur chauffeur,guide,petit dejeuner
on faite le texte pour le logemenen Si maison SINON SI appartement
pour les service c'est une liste donc on va faire une variable tableau [] SI services choisis==> PUSH
ensuite avec inner HTMl on vinet afficher dans le navigateur


