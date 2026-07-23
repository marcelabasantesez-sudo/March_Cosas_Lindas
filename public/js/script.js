/* MARCH'S COSAS LINDAS - Main JavaScript */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS animations if loaded
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true
    });
  }

  console.log("March's Cosas Lindas - Inicializado correctamente.");
});
