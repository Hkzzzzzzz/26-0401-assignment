/* ==========================================================
   Personal Portfolio – main.js
   ========================================================== */

'use strict';

// ===================== Typed-text hero =====================
const roles = [
  '全栈开发工程师',
  'UI / UX 设计爱好者',
  'Web 技术探索者',
  '开源贡献者',
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl  = document.getElementById('typedText');
const TYPING_SPEED   = 90;
const DELETING_SPEED = 50;
const PAUSE_AFTER    = 1800;

function typeText() {
  if (!typedEl) return;
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typedEl.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeText, PAUSE_AFTER);
      return;
    }
  } else {
    typedEl.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeText, isDeleting ? DELETING_SPEED : TYPING_SPEED);
}

// Start after a short delay so the page settles
setTimeout(typeText, 600);


// ===================== Nav: scroll + active link =====================
const header  = document.querySelector('.site-header');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('main section[id]');

function updateNav() {
  // sticky style
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // highlight active section
  let current = '';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();


// ===================== Mobile nav toggle =====================
const navToggle = document.getElementById('navToggle');
const navList   = document.getElementById('navList');

navToggle.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click
navList.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ===================== Scroll-reveal (IntersectionObserver) =====================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // animate skill bars when they enter view
        entry.target.querySelectorAll('.skill-bar__fill').forEach((bar) => {
          bar.style.width = bar.dataset.width + '%';
        });
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Also trigger skill bars when the active panel is shown
function animateBarsInPanel(panelId) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  panel.querySelectorAll('.skill-bar__fill').forEach((bar) => {
    if (bar.closest('.reveal.visible')) {
      bar.style.width = bar.dataset.width + '%';
    }
  });
}


// ===================== Skills tabs =====================
const tabs = document.querySelectorAll('.skills__tab');
const panels = document.querySelectorAll('.skills__panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.target);
    if (target) {
      target.classList.add('active');
      // re-observe reveals in newly visible panel
      target.querySelectorAll('.reveal').forEach((el) => {
        if (!el.classList.contains('visible')) {
          revealObserver.observe(el);
        }
      });
      animateBarsInPanel(tab.dataset.target);
    }
  });
});


// ===================== Contact form (client-side demo) =====================
const form          = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

function showError(fieldId, errorId, msg) {
  const field = document.getElementById(fieldId);
  const span  = document.getElementById(errorId);
  if (field)  field.classList.add('error');
  if (span)   span.textContent = msg;
}

function clearErrors() {
  form.querySelectorAll('.error').forEach((el) => el.classList.remove('error'));
  form.querySelectorAll('.form-error').forEach((el) => el.textContent = '');
}

function validateForm() {
  let valid = true;
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) {
    showError('name', 'nameError', '请输入你的姓名');
    valid = false;
  }
  if (!email || !emailRegex.test(email)) {
    showError('email', 'emailError', '请输入有效的邮箱地址');
    valid = false;
  }
  if (!message) {
    showError('message', 'messageError', '消息不能为空');
    valid = false;
  }
  return valid;
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    if (!validateForm()) return;

    // Simulate async send
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = '发送中…';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.textContent = '发送消息 →';
      submitBtn.disabled = false;
      formSuccess.classList.add('show');
      setTimeout(() => formSuccess.classList.remove('show'), 4000);
    }, 1000);
  });
}


// ===================== Smooth back-to-top =====================
document.querySelector('.footer__back-top')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
