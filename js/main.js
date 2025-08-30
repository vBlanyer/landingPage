document.addEventListener("DOMContentLoaded", () => {
  // Menú hamburguesa para nav responsivo
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const nav = document.querySelector('nav');
  if (hamburgerBtn && nav) {
      hamburgerBtn.addEventListener('click', function() {
          nav.classList.toggle('open');
          hamburgerBtn.classList.toggle('active');
      });
  }

  const carousels = document.querySelectorAll(".vertical-carousel .carousel-track");
  carousels.forEach(track => {
    const items = Array.from(track.children);
    const itemHeight = items[0].offsetHeight;
    const totalItems = items.length;
    // Duplicar contenido para efecto infinito
    items.forEach(item => track.appendChild(item.cloneNode(true)));

    let position = 0;
    let direction = -1; // -1: arriba, 1: abajo
    const speed = 0.5; // píxeles por frame

    function scroll() {
      track.style.transition = "transform 0.5s linear";
      position += speed * direction;
      track.style.transform = `translateY(${position}px)`;

      // Cambiar dirección al llegar al final o al inicio
      if (position <= -itemHeight * totalItems) {
        direction = 1; // Cambia a abajo
      } else if (position >= 0) {
        direction = -1; // Cambia a arriba
      }
      requestAnimationFrame(scroll);
    }
    scroll();
  });
});
