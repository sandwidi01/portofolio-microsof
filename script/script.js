// Animation du header au chargement
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header h1");
  header.style.opacity = 0;
  setTimeout(() => {
    header.style.transition = "opacity 2s ease";
    header.style.opacity = 1;
  }, 500);
});

// Interactivité formulaire
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Merci pour votre message, je vous répondrai bientôt !");
  form.reset();
});
