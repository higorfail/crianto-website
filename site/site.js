// Pecas que se mexem: tocam so quando aparecem; os botoes pausam todas
const videos = [...document.querySelectorAll('video')], botoes = [...document.querySelectorAll('.pausa')];
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
let quer = !calmo.matches;
const aplicar = () => {
  document.documentElement.classList.toggle('parou', !quer);
  videos.forEach(v => { v.muted = true; quer && v.naTela ? v.play().catch(() => {}) : v.pause(); });
  botoes.forEach(b => {
    b.setAttribute('aria-label', quer ? 'Pausar movimento' : 'Tocar movimento');
    b.title = quer ? 'Pausar movimento' : 'Tocar movimento';
    b.querySelector('[data-tocando]').style.display = quer ? 'block' : 'none';
    b.querySelector('[data-parado]').style.display = quer ? 'none' : 'block';
  });
};
const olho = new IntersectionObserver(es => { es.forEach(e => { e.target.naTela = e.isIntersecting; }); aplicar(); }, { rootMargin: '15% 0px' });
videos.forEach(v => olho.observe(v));
botoes.forEach(b => b.addEventListener('click', () => { quer = !quer; aplicar(); }));
calmo.addEventListener('change', () => { quer = !calmo.matches; aplicar(); });
aplicar();
// Rodape: o codigo dos objetos so baixa quando a pessoa chega perto
const queda = document.querySelector('.queda'), aqui = document.currentScript.src;
if (queda) { const o = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); const s = document.createElement('script'); s.src = new URL('queda.js', aqui); document.head.append(s); }, { rootMargin: '2400px 0px' }); o.observe(queda); }
// Menu do celular: fecha ao escolher, ao clicar fora e no Esc
const menu = document.querySelector('.menu');
if (menu) {
document.addEventListener('click', e => { if (menu.open && (!menu.contains(e.target) || e.target.closest('nav a'))) menu.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
}
