const inscription = document.querySelector('.runway-message');
const characters = Array.from(inscription.textContent);
const letters = characters.map((character, index) => {
  const letter = document.createElement('span');
  letter.textContent = character;
  letter.style.setProperty('--order', index);
  return letter;
});
inscription.replaceChildren(...letters);

const hero = document.querySelector('.hero');
const finalSilhouette = document.querySelector('.runway');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

finalSilhouette.addEventListener('animationend', event => {
  if (event.animationName === 'stage-lights' && !motion.matches) {
    hero.classList.add('year-lit');
  }
});

motion.addEventListener('change', () => {
  if (motion.matches) hero.classList.remove('playing', 'year-lit');
});

function startShow() {
  const poses = new Image();
  poses.src = 'steps-rear.webp';
  poses.decode().then(() => {
    if (!motion.matches) hero.classList.add('playing');
  }).catch(() => {
    if (!motion.matches) hero.classList.add('year-lit');
  });
}

if (window.frameElement?.dataset.holdIntro) {
  window.addEventListener('batel-intro-complete', startShow, { once: true });
} else {
  startShow();
}
