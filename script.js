// ===============================
// 13. CALCUL DU MONTANT TOTAL
// ===============================
function calculerMontantTotal() {

  // ===============================
  // 1. RECUPERER LES VALEURS
  // ===============================
  const typeLogement = document.getElementById("type-logement").value;
  const nombrePersonnes = Number(document.getElementById("nombre-personnes").value);
  const dateArrive = document.getElementById("date-arrive").value;
  const dateDepart = document.getElementById("date-depart").value;

  const chauffeur = document.getElementById("chauffeur");
  const petitDejeuner = document.getElementById("petit-dejeuner");
  const guide = document.getElementById("guide");

  // ===============================
  // 2. CALCULER LE NOMBRE DE NUITS
  // ===============================
  const arrivee = new Date(dateArrive);
  const depart = new Date(dateDepart);

  const oneDay = 24 * 60 * 60 * 1000;
  const nights = Math.round((depart - arrivee) / oneDay);

  // ===============================
  // 3. INITIALISER LE TOTAL
  // ===============================
  let total = 0;

  // ===============================
  // 4. AJOUTER LE PRIX DU LOGEMENT
  // ===============================
  if (typeLogement === "maison") {
    total += 200 * nights;
  }

  else if (typeLogement === "appartement") {
    total += 100 * nights;
  }

  // ===============================
  // 5. AJOUTER LE CHAUFFEUR
  // ===============================
  if (chauffeur.checked) {
    total += 11 * nights;
  }

  // ===============================
  // 6. AJOUTER LE PETIT-DEJEUNER
  // ===============================
  if (petitDejeuner.checked) {
    total += 15 * nombrePersonnes * nights;
  }

  // ===============================
  // 7. AJOUTER LE GUIDE
  // ===============================
  if (guide.checked) {
    total += 20;
  }

  // ===============================
  // 8. RETOURNER LE TOTAL
  // ===============================
  return total;
}