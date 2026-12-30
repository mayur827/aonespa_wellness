// Runs only on pages that have the team slider
if (document.querySelector('.track')) {
const track = document.querySelector('.track');
const dotsBox = document.querySelector('.dots');
const cards = [...track.children];
let current = 0;

// Copy the first cards to the end so the last slides have no empty space
cards.slice(0, 2).forEach(card => {
  const copy = card.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  track.appendChild(copy);
});

const dots = cards.map((_, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show slide ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsBox.appendChild(dot);
  return dot;
});

function goTo(i) {
  current = (i + cards.length) % cards.length;
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  track.style.transform = `translateX(-${current * step}px)`;
  dots.forEach((d, n) => d.classList.toggle('active', n === current));
}

// Swipe on touch screens
let startX = 0;
track.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
track.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) goTo(current + (diff < 0 ? 1 : -1));
});

window.addEventListener('resize', () => goTo(current));
goTo(0);
}
