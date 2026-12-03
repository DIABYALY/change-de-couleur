// Attendre le chargement complet du DOM
document.addEventListener("DOMContentLoaded", function() {

    // Sélectionner les éléments HTML
    const colorBox = document.getElementById("color-box");

    const changeColorBtn = document.getElementById("change-color-btn");


    // Fonction pour générer une couleur aléatoire
    function getRandomColor() {

        // Générer un nombre hexadécimal aléatoire
        const randomColor = Math.floor(Math.random() * 16777215);

        // Convertir le nombre en code hexadécimal
        const color = "#" + randomColor.toString(16).padStart(6, "0");

        return color;
    }


    // Ajouter un événement au bouton
    changeColorBtn.addEventListener("click", function() {

        // Générer une nouvelle couleur
        const newColor = getRandomColor();

        // Modifier la couleur de la boîte
        colorBox.style.backgroundColor = newColor;

        // Afficher la couleur dans la console
        console.log("Nouvelle couleur :", newColor);

    });

});