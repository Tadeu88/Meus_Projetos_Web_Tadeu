const detailsElements = document.querySelectorAll('details');

detailsElements.forEach((details) => {
  // Abre os detalhes (details) quando o mouse entra na área
  details.addEventListener('mouseenter', () => {
    details.open = true;
  });

  // Fecha os detalhes (details) quando o mouse deixa a área
  details.addEventListener('mouseleave', () => {
    details.open = false;
  });
});