// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('menu');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Année du pied de page
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Formulaire : envoi via Formspree sans quitter la page
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
if (form && status) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Envoi en cours…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error();
      status.className = 'form-status ok';
      status.textContent = 'Merci, votre demande a bien été envoyée. Je vous recontacte sous 24h.';
      form.reset();
    } catch {
      status.className = 'form-status err';
      status.textContent = "L'envoi n'a pas abouti. Merci d'appeler le +216 98 324 876 ou d'écrire à laafifyiadh@gmail.com.";
    } finally {
      button.disabled = false;
    }
  });
}

// Apparition douce des cartes au défilement
const items = document.querySelectorAll('.service-card, .door, .stat, .about, .contact, .review');
if ('IntersectionObserver' in window) {
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  items.forEach(el => io.observe(el));
}

// Compteurs animés (20+ ans, 4,9/5)
const counters = document.querySelectorAll('.count');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (counters.length && 'IntersectionObserver' in window && !reduce) {
  const co = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const to = parseFloat(el.dataset.to);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      const start = performance.now();
      const step = now => {
        const t = Math.min(Math.max((now - start) / 1400, 0), 1);
        const v = to * (1 - Math.pow(1 - t, 3));
        el.textContent = v.toFixed(dec).replace('.', ',');
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      co.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(el => co.observe(el));
}
