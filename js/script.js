/* 1. Image viewer: click a photo or certificate to open it larger. */
const viewer = document.getElementById('viewer');
const viewerImg = document.getElementById('viewer-img');

document.querySelectorAll('[data-zoom]').forEach((button) => {
  button.addEventListener('click', () => {
    const img = button.querySelector('img');
    viewerImg.src = img.src;
    viewerImg.alt = img.alt;
    viewer.showModal();
  });
});

// Click anywhere on the dialog to close it (Esc also works by default)
viewer.addEventListener('click', () => viewer.close());


/* 2. Menu: mark the section that is currently in view. */
const links = [...document.querySelectorAll('.site-nav a')];
const sections = links
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function markCurrent() {
  const line = window.innerHeight * 0.25;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) current = section;
  });
  // At the very top of the page, the first section is current
  if (window.scrollY < 4) current = sections[0];
  // At the very bottom of the page, the last section is current
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  links.forEach((link) => {
    const active = link.getAttribute('href') === '#' + current.id;
    link.setAttribute('aria-current', active ? 'true' : 'false');
  });
}

window.addEventListener('scroll', markCurrent, { passive: true });
window.addEventListener('resize', markCurrent);
markCurrent();