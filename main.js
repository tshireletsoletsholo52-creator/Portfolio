// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// Mobile nav toggle
function toggleMenu() {
  const ul = document.querySelector('nav ul');
  ul.classList.toggle('open');
  if (ul.style.display === 'none' || !ul.style.display) {
    ul.style.display = 'flex';
  } else {
    ul.style.display = 'none';
  }
}
