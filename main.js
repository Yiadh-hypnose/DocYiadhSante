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
const items = document.querySelectorAll('.service-card, .about, .contact, .review');
if ('IntersectionObserver' in window) {
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  items.forEach(el => io.observe(el));
}
