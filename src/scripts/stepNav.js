const links = Array.from(document.querySelectorAll('[data-step-link]'));
const sections = links
  .map((link) => document.getElementById(link.dataset.stepLink))
  .filter((section) => section !== null);
const nav = document.querySelector('.step-nav');

if (links.length > 0 && sections.length > 0) {
  let ticking = false;

  const update = () => {
    ticking = false;
    const probe = (nav ? nav.getBoundingClientRect().bottom : 0) + 24;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    let activeId = sections[0].id;
    if (atBottom) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) {
          activeId = section.id;
        }
      }
    }

    for (const link of links) {
      const isActive = link.dataset.stepLink === activeId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('hashchange', requestUpdate);
  update();
}
