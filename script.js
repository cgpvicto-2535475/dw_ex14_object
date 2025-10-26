const livres = [
    { titre: "1984", auteur: "George Orwell", annee: 1949, disponible: true },
    { titre: "Le Seigneur des anneaux", auteur: "J.R.R. Tolkien", annee: 1954, disponible: false },
    { titre: "Dune", auteur: "Frank Herbert", annee: 1965, disponible: true },
    { titre: "Fahrenheit 451", auteur: "Ray Bradbury", annee: 1953, disponible: true },
    { titre: "Le messie de Dune", auteur: "Frank Herbert", annee: 1969, disponible: true },
];
// Partie 1 : Lecturee et affichage 
console.log(livres[0].titre);
console.log(livres.length);
for (let i = 0; i < livres.length; i++) {
    console.log(livres[i].titre + " de " + livres[i].auteur);
}
// Partie 2 - Manipulation de données
livres.push({ titre: "Neuromancien", auteur: "William Gibson", annee: 1984, disponible: false })
livres[1].disponible = true;
const Fahrenheit451 = livres.find(livre => livre.titre === "Fahrenheit 451");
enleve = livres.splice(Fahrenheit451, 1);
// Partie 3 - Recherche et filtrage 
 let LivresDispo = livres.filter((livre)=> {
    return livre.annee > 1960
 });
 console.log(LivresDispo);
const livresFrankHerbert = livres.filter((livre) => {
    return livre.auteur === "Frank Herbert"
});
if (livresFrankHerbert.length<1){
    console.log("Aucun livre de Frank Herbert trouvé")
}
else {
    console.log("Livres trouvés : " + livresFrankHerbert.map(livre => livre.titre).join(", "));
};
// Partie 4 - Fonction d'affichage du catalogue
function aficherCatalogue(livres) {
    livres = livres.sort((a, b) => a.annee - b.annee);
   let livresParAnnee = livres.map((livre) => {
    return (livre.titre + " ( " +livre.auteur + " ) - " + (livre.disponible ? "Disponible" : "Non disponible"));});
    return livresParAnnee};
console.log(aficherCatalogue(livres));
// Partie 5 - Lancer une recherche depuis un bouton
rechercherLivre = () => {
let auteurRecherche = livres.filter((livre) => {
    return livre.auteur === prompt("Entrez le nom de l'auteur : ");
});
alert("Livres trouvés : " + auteurRecherche.map(livre => livre.titre).join(", "))};