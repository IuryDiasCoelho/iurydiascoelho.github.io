const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('section, .projeto, .card, .exp').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

// Carrossel de projetos
const car = document.getElementById('carrossel');
if (car) {
  const slides = car.querySelectorAll('.slide');
  const pontos = document.getElementById('pontos');
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Ir para o projeto ' + (i + 1));
    b.onclick = () => slides[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    pontos.appendChild(b);
  });
  const passo = () => slides[0].offsetWidth + 18;
  document.getElementById('ant').onclick = () => car.scrollBy({ left: -passo(), behavior: 'smooth' });
  document.getElementById('prox').onclick = () => car.scrollBy({ left: passo(), behavior: 'smooth' });
  const marcar = () => {
    const i = Math.round(car.scrollLeft / passo());
    pontos.querySelectorAll('button').forEach((b, j) => b.classList.toggle('ativo', j === i));
  };
  car.addEventListener('scroll', marcar, { passive: true });
  marcar();
}

// Terminal digitando na capa
const term = document.getElementById('term');
if (term) {
  const linhas = [
    '$ whoami', 'iury_dias_coelho — backend jr.',
    '$ missao --atual', 'projeto em produção + 8 anos de operações críticas',
    '$ contratar --agora', 'resposta em até 24h ✓'
  ];
  let li = 0, ci = 0, txt = '';
  const digitar = () => {
    if (li >= linhas.length) { term.innerHTML = txt + '<span class="cmd">▌</span>'; return; }
    const linha = linhas[li];
    if (ci <= linha.length) {
      const parcial = linha.slice(0, ci);
      term.innerHTML = txt + (linha.startsWith('$') ? '<span class="cmd">' + parcial + '</span>' : parcial) + '▌';
      ci++; setTimeout(digitar, linha.startsWith('$') ? 55 : 18);
    } else {
      txt += (linha.startsWith('$') ? '<span class="cmd">' + linha + '</span>' : linha) + '\n';
      li++; ci = 0; setTimeout(digitar, 320);
    }
  };
  digitar();
}

// Ampliar certificados
const lb = document.getElementById('lightbox');
if (lb) {
  document.querySelectorAll('[data-ampliar]').forEach(img => {
    img.onclick = () => { lb.querySelector('img').src = img.src; lb.hidden = false; };
  });
  lb.onclick = () => { lb.hidden = true; };
}
