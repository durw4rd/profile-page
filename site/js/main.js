// Show the sticky menu and the back-to-top button once the name on the
// landing screen has scrolled out of view.
const afterLanding = document.querySelectorAll('[data-after-landing]');

new IntersectionObserver(([entry]) => {
  const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
  afterLanding.forEach((element) => element.classList.toggle('is-active', scrolledPast));
}).observe(document.querySelector('.landing__line'));

// Slide the skill bars in the first time they are seen. They are hidden from
// here rather than in the CSS, so they stay visible if this script fails.
const skills = document.querySelector('.skills');
skills.classList.add('is-waiting');

new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  skills.classList.remove('is-waiting');
  observer.disconnect();
}, { threshold: 0.3 }).observe(skills);
