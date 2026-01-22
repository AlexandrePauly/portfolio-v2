// Détecter la langue du navigateur
const userLanguage = (navigator.language || navigator.userLanguage).includes('fr') ? 'fr' : 'en';

if (userLanguage == 'fr') {
  window.location.href = 'page-fr.html'
}
else {
  window.location.href = 'page-en.html'
}