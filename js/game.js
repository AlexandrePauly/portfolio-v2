// Initialisation de variables
let cursorActive = false;    // Etat global
let rafId = null;            // Pour annuler requestAnimationFrame
let mouseMoveHandler = null; // Pour retirer l'event listener

// Fonciton pour afficher un curseur customisé
function toggleCursor(elt) {
  // elt.animate([
	// 	{
	// 		offset: 0,
	// 		filter: "blur(0)"
	// 	},
	// 	{
	// 		offset: 1,
	// 		filter: "blur(12px) opacity(0%)"
	// 	}
	// ],{				 
	// 	duration: 1000,
	// 	easing: 'linear',
	// 	delay: 0,
	// 	iterations: 1,
	// 	direction: 'normal',
	// 	fill: 'forwards',
	// });

	// // On attend 1s que l'animation se termine
	// setTimeout(function(){ elt.style.display = "none" }, 1000);

    // document.body.style.overflow = "hidden";
    // document.documentElement.style.overflow = "hidden"; // pour <html>

    // // Récupère tous les dpad
    // const dpads = document.getElementsByClassName("scroll-arrow-container");

    // // Convertir en tableau pour itérer plus facilement
    // Array.from(dpads).forEach((dpad, index) => {
    //     dpad.classList.remove("hidden");
    //     setTimeout(() => dpad.classList.add("active"), 10); // lance l'animation
    // });

  const tracker = document.querySelector('.cursor-tracker');
  if (!tracker) return;

  // Activer le curseur
  if (!cursorActive) {
    cursorActive = true;
    tracker.style.opacity = 1;

    // Initialisation de variables
    let trackerSize = tracker.offsetWidth;
    let trackerX = 0;
    let trackerY = 0;
    let mouseX = 0;
    let mouseY = 0;
    const speed = 0.05;

    // Calcul de la position de la souris
    mouseMoveHandler = e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    document.addEventListener('mousemove', mouseMoveHandler);

    // Position du curseur
    const updatePosition = () => {
      const distanceX = mouseX - (trackerX + trackerSize / 2);
      const distanceY = mouseY - (trackerY + trackerSize / 2);

      trackerX += distanceX * speed;
      trackerY += distanceY * speed;

      tracker.style.transform = `translate(${trackerX}px, ${trackerY}px)`;

      rafId = requestAnimationFrame(updatePosition);
    };

    updatePosition();
  }
  // Désactiver le curseur
  else {
    cursorActive = false;
    tracker.style.opacity = 0;

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (mouseMoveHandler) {
      document.removeEventListener('mousemove', mouseMoveHandler);
      mouseMoveHandler = null;
    }
  }
}