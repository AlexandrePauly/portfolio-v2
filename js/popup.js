// Fonction pour ouvrir l'image
function showPopup(){
    let popup = document.getElementById('popup'); // Élément de le popup

    popup.classList.toggle('visible');

    // Fermeture de l'image
    popup.addEventListener('click', hidePopup, false);
}

// Fonction pour fermer l'image
function hidePopup(e){
    let popup = document.getElementById('popup'); // Élément de le popup

    if(e == 'close'){
        popup.classList.toggle('visible');

        // Suppression des images du projet et des languages utilisés pour ne pas qu'ils restent affichés entre les popup
        document.querySelector("#popup .content-leftCol .slider").innerHTML = "";
        document.querySelector("#popup .content-rightCol .languages-used").innerHTML = "";
    }
    else if(e.target == popup){
        popup.classList.toggle('visible');

        // Suppression des images du projet et des languages utilisés pour ne pas qu'ils restent affichés entre les popup
        document.querySelector("#popup .content-leftCol .slider").innerHTML = "";
        document.querySelector("#popup .content-rightCol .languages-used").innerHTML = "";
    }
}
