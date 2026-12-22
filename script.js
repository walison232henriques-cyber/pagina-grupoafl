// Animação de entrada dos cartões ao abrir/rolar a página
const elementos = document.querySelectorAll("header, main a, footer");
elementos.forEach((el, i) => {
  el.classList.add("revelar");
  el.style.transitionDelay = Math.min(i * 70, 420) + "ms";
});
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
elementos.forEach((el) => observador.observe(el));
