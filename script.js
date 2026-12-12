'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('open', !expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 601px)').addEventListener('change', closeMenu);

// The product animation appears on the homepage only.
const animationButton = document.querySelector('.animation-toggle');
const patchImage = document.querySelector('#hero-patch');
if (animationButton && patchImage) {
  animationButton.addEventListener('click', () => {
    const paused = animationButton.getAttribute('aria-pressed') !== 'true';
    patchImage.src = paused ? 'assets/patch-still.png' : 'assets/patch-rotating.gif';
    animationButton.setAttribute('aria-pressed', String(paused));
    animationButton.setAttribute('aria-label', paused ? 'Play patch animation' : 'Pause patch animation');
    animationButton.querySelector('.animation-label').textContent = paused ? 'Play' : 'Pause';
  });
}

document.querySelector('.copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  const address = document.querySelector('.contact-email');
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = 'Email copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(address);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected — press Ctrl+C or ⌘C to copy.';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Founder profiles use native details/summary, including keyboard and no-JS support.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06 });
  document.querySelectorAll('.section-heading, .diary-figure, .solution-grid, .team-grid, .contact-grid, .workflow-grid, .context-note').forEach(section => {
    section.classList.add('reveal');
    if (section.getBoundingClientRect().top >= window.innerHeight) section.classList.add('is-pending');
    observer.observe(section);
  });
  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      document.querySelectorAll('.is-pending').forEach(section => section.classList.remove('is-pending'));
      observer.disconnect();
    }
  });
}
