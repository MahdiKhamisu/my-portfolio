// Mobile navigation: toggle the menu and keep its accessible state in sync.
const menuButton = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  menu.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menu.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      menuButton.focus();
    }
  });
}

// Project filters: show only cards in the selected category.
const filterButtons = document.querySelectorAll('.filters button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    projectCards.forEach(card => {
      card.hidden = button.dataset.filter !== 'all' &&
        card.dataset.category !== button.dataset.filter;
    });
  });
});

// Contact form: validate fields and prepare an email in the visitor's mail app.
// Replace this address with your own before publishing.
const CONTACT_EMAIL = 'your@email.com';
const contactForm = document.getElementById('form');
const formStatus = document.getElementById('status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formStatus.textContent = 'Please enter your name, a valid email address, and project details.';
      contactForm.reportValidity();
      return;
    }

    const values = new FormData(contactForm);
    const name = String(values.get('name')).trim();
    const email = String(values.get('email')).trim();
    const message = String(values.get('message')).trim();
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);

    formStatus.textContent = 'Opening your email app with your message ready.';
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
}

// Update the footer year automatically.
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

