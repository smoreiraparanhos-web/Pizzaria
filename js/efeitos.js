// Efeitos de rolagem: revela as seções quando chegam na tela e destaca, nas abas do
// cardápio, a parte que está sendo vista. A classe .efeitos só entra se este módulo rodar:
// se ele falhar, nada fica escondido esperando uma animação que nunca vem.

export function iniciarEfeitos() {
  const revelar = document.querySelectorAll('[data-revelar]');
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('efeitos');

  const aparecer = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visivel');
      aparecer.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  revelar.forEach((el) => aparecer.observe(el));

  const abas = [...document.querySelectorAll('.abas a')];
  const porGrupo = new Map(abas.map((a) => [document.querySelector(a.hash), a]));
  const marcar = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      abas.forEach((a) => a.removeAttribute('aria-current'));
      porGrupo.get(e.target)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  porGrupo.forEach((_, grupo) => grupo && marcar.observe(grupo));
}
