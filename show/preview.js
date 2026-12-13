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

const poses = new Image();
poses.src = 'steps-rear.webp';
poses.decode().then(() => {
  if (!motion.matches) hero.classList.add('playing');
}).catch(() => {
  if (!motion.matches) hero.classList.add('year-lit');
});
