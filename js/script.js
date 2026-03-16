// =============================================
// Scroll-based Fade-in Animation
// =============================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// =============================================
// Contact Form → mailto
// =============================================
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const offer   = form.querySelector('#offer').value.trim();
    const message = form.querySelector('#message').value.trim();

    const subject = encodeURIComponent('Kaufanfrage: my-ki-agent.de');

    const body = encodeURIComponent(
`Hallo,

ich möchte eine Anfrage für die Domain my-ki-agent.de stellen.

Name: ${name}
E-Mail: ${email}
Preisangebot: ${offer ? offer + ' €' : 'Kein Angebot angegeben'}

Nachricht:
${message || 'Keine weitere Nachricht.'}

Mit freundlichen Grüßen
${name}`
    );

    window.location.href = `mailto:deniz.bektas@ymail.com?subject=${subject}&body=${body}`;
  });
}
