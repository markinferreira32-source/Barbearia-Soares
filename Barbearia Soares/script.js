/* =============================================
   BARBEARIA SOARES — JAVASCRIPT
   script.js
   ============================================= */

/* ===== CONFIGURAÇÕES — EDITE AQUI ===== */
// 🔧 Número de WhatsApp com DDI+DDD+número (sem espaços ou símbolos)
const WHATSAPP_NUMBER = "5547999302983";
// 🔧 Mensagem automática enviada ao clicar em agendar
const WHATSAPP_MESSAGE = "Olá! Vim através do site e gostaria de agendar um horário. 😊";
/* ======================================= */


/* ===== WHATSAPP — AGENDAMENTO ===== */
function agendarWhatsApp(e) {
  if (e) e.preventDefault();
  const msg = encodeURIComponent(WHATSAPP_MESSAGE);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
}


/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2200);
});


/* ===== MENU MOBILE ===== */
const toggle   = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const menuIcon = document.getElementById('menu-icon');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuIcon.className = navLinks.classList.contains('open')
    ? 'fas fa-times'
    : 'fas fa-bars';
});

// Fecha o menu ao clicar em um link
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuIcon.className = 'fas fa-bars';
  });
});


/* ===== SCROLL REVEAL ===== */
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Anima as barras de habilidade ao entrar na tela
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));


/* ===== BARRAS DE HABILIDADE — SEÇÃO SOBRE ===== */
const aboutSection = document.getElementById('sobre');

if (aboutSection) {
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    });
  }, { threshold: 0.3 });

  aboutObserver.observe(aboutSection);
}


/* ===== SMOOTH SCROLL — LINKS ÂNCORA ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    // Ignora links sem destino ou de agendamento
    if (href === '#' || this.classList.contains('agendar-wa')) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});