// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const burger = document.getElementById('burger');
const links = document.querySelector('.nav__links');
if (burger) {
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', false);
    })
  );
}

// Scroll reveal
const revealTargets = document.querySelectorAll(
  '.section-head, .about__body p, .skill-card, .project, .edu-col, .cert-card, .contact__inner'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealTargets.forEach(el => io.observe(el));

// Certificate lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxIssuer = document.getElementById('lightboxIssuer');
const lightboxDate = document.getElementById('lightboxDate');
let lastFocused = null;

function openLightbox(card) {
  const full = card.dataset.full;
  if (!full) return;
  lightboxImg.src = full;
  lightboxImg.alt = card.dataset.title || 'Certificate';
  lightboxTitle.textContent = card.dataset.title || '';
  lightboxIssuer.textContent = card.dataset.issuer || '';
  lightboxDate.textContent = card.dataset.date || '';
  lastFocused = document.activeElement;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightbox.querySelector('.lightbox__close').focus();
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll('.cert-card[data-full]').forEach(card => {
  card.addEventListener('click', () => openLightbox(card));
});
lightbox.querySelectorAll('[data-close]').forEach(el =>
  el.addEventListener('click', closeLightbox)
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
});
