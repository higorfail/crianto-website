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
// Mouse sobre um trabalho: a bola Ver acompanha
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let v, x = 0, y = 0, px = 0, py = 0, r = 0;
  const alvo = '.obra>:first-child,.cartao>:first-child,.prox>:last-child', solto = matchMedia('(prefers-reduced-motion: reduce)');
  const anda = () => { const k = solto.matches ? 1 : .22; px += (x - px) * k; py += (y - py) * k; v.style.transform = `translate(${px}px,${py}px)`; r = Math.abs(x - px) + Math.abs(y - py) > .3 ? requestAnimationFrame(anda) : 0; };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const em = e.target.closest && e.target.closest(alvo) && !e.target.closest('button'); if (!em) { if (v) v.classList.remove('on'); return; }
    if (!v) { v = document.createElement('div'); v.id = 'ver'; v.textContent = 'Ver'; v.setAttribute('aria-hidden', 'true'); (document.getElementById('topo') || document.body).append(v); v.offsetWidth; }
    x = e.clientX; y = e.clientY; if (!v.classList.contains('on')) { px = x; py = y; v.classList.add('on'); } if (!r) r = requestAnimationFrame(anda); }, { passive: true });
  addEventListener('scroll', () => v && v.classList.remove('on'), { passive: true }); document.addEventListener('pointerleave', () => v && v.classList.remove('on'));
}
// Menu do celular: fecha ao escolher, ao clicar fora e no Esc
const menu = document.querySelector('.menu');
if (menu) {
document.addEventListener('click', e => { if (menu.open && (!menu.contains(e.target) || e.target.closest('nav a'))) menu.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
}
