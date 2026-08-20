// script.js

// Message de bienvenue interactif
document.addEventListener("DOMContentLoaded", () => {
  alert("Bienvenue sur mon portfolio !");
});

// Interactivité formulaire
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Merci pour votre message, je vous répondrai bientôt !");
  form.reset();
});
