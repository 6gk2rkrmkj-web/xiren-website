(() => {
  const slidesEl = document.querySelector('.slides');
  if (!slidesEl) return;
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.querySelector('.dots');
  let idx = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => go(i));
    dotsWrap.appendChild(dot);
  });

  function go(i) {
    idx = i;
    slidesEl.style.transform = `translateX(-${100 * i}%)`;
    document.querySelectorAll('.dot').forEach((d, n) => d.classList.toggle('active', n === i));
  }

  setInterval(() => go((idx + 1) % slides.length), 5200);
})();
