// Fonction pour animer le menu
function toggleMenu() {
  document.body.classList.toggle("open"); 
}

// Fonction pour afficher une notification avec un message formaté
function showToast(type){
  if (type == "mail_copied" || type == "phone_copied"){
    // Toast à afficher
    const toast = document.getElementById("toast");
    const toastContentIcon = document.getElementById("toast-content-icon-container");
    const toastIcon = document.querySelectorAll("#toast-content-icon-container i")[0];    
    
    // Message du toast
    try {
      // Initialisation de variables
      var copyText = "alexandrepauly775@gmail.com"; // Texte à copier
      const tempTextArea = document.createElement('textarea'); // Création d'un élément de texte temporaire
      tempTextArea.value = copyText;

      // Ajout de l'élément temporaire au DOM
      document.body.appendChild(tempTextArea);

      // Sélection du texte dans l'élément temporaire
      tempTextArea.select();

      // Copie du message
      document.execCommand('copy');

      // Suppression de l'élément temporaire du DOM
      document.body.removeChild(tempTextArea);

      toastIcon.classList.add("fa-check");
      toast.style.backgroundColor = 'var(--toast-success-bg)';
      toast.style.borderBottomColor = 'var(--toast-success-color)';
      toastContentIcon.style.backgroundColor = 'var(--toast-success-color)';
      document.getElementById("toast-title").innerHTML = 'Success';
      if (type == "mail_copied") {
        document.getElementById("toast-label").innerHTML = 'Email successfully copied';
      }
      else {
        document.getElementById("toast-label").innerHTML = 'Phone number successfully copied';
      }    
    } catch (error) {
      toastIcon.classList.add("fa-times");
      toast.style.backgroundColor = 'var(--toast-error-bg)';
      toast.style.borderBottomColor = 'var(--toast-error-color)';
      toastContentIcon.style.backgroundColor = 'var(--toast-error-color)';
      document.getElementById("toast-title").innerHTML = 'Error';
      if (type == "mail_copied") {
        document.getElementById("toast-label").innerHTML = 'Unfortunately, we did not copy the email.';
      }
      else {
        document.getElementById("toast-label").innerHTML = 'Unfortunately, we did not copy the phone number.';
      }    }

    // Animation pour l'affichage du toast
    toast.style.display = "flex";
    toast.animate([
      {
        opacity: "0",
        offset: 0
      },
        {
        opacity: "1",
        offset: 0.2
      },
      {
        opacity: "1",
        offset: 0.8
      },
      {
        opacity: "0",
        offset: 1,
      }],
      {				 
          duration: 5000,
          easing: 'linear',
          delay: 0,
          iterations: 1,
          direction: 'normal',
          fill: 'forwards'
      });

    setTimeout(function () {
        toast.style.display = "none";
    }, 5000);
  }
}

// Fonction pour ouvrir un lien externe
function goToWebsite(url) {
  window.open(url)
}

// Event - Anime la page d'accueil
document.addEventListener("DOMContentLoaded", function () {
  const text = "PORTFOLIO";
  let i = 0;

  // Effet d'écriture sur certains éléments
  function writerStyle() {
    // Ecrire tant que ce n'est pas terminé
    if (i < text.length) {
      document.getElementById("typing").innerHTML += text.charAt(i);
      i++;
      setTimeout(writerStyle, 200);
    } 
    // Sinon afficher le reste des éléments
    else {
      // Supprime le curseur
      document.getElementById("typing").style.borderRight = "none";

      // Retarder l'affichage de 3 secondes
      setTimeout(() => {
        document.getElementById("page-home-bottom").classList.add("show");
        setTimeout(function(){ document.getElementById("burger-container").classList.add("show") }, 1000);
        setTimeout(function(){ document.getElementsByClassName("scroll-arrow-container")[0].classList.add("show") }, 2000);
      }, 500);
    }
  }

  // Cacher dès le départ (au cas où le navigateur afficherait trop vite)
  document.getElementById("page-home-bottom").style.opacity = "0";
  document.getElementById("burger-container").style.opacity = "0";
  document.getElementsByClassName("scroll-arrow-container")[0].style.opacity = "0";

  // document.body.style.overflow = "hidden";
  // document.documentElement.style.overflow = "hidden"; // pour <html>

  writerStyle();

  const img = document.getElementsByClassName("burger")[0];          

  // Changement de la couleur de l'icon en fonction de la page
  window.addEventListener("scroll", () => {    
      // Si le scroll est supérieur à 1vh - 40px, changement d'image
      if (window.scrollY > window.innerHeight - 40) {
          img.style.backgroundImage = 'url("img/icon/menu_black.png")';
      } else {
          img.style.backgroundImage = 'url("img/icon/menu_white.png")';
      }
  });
});