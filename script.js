// ===== script.js =====

// ---------- mobile hamburger menu ----------
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // close menu when a nav link is clicked (smooth scroll + hide)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ---------- active nav highlight on scroll (optional but nice) ----------
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  const scrollPos = window.scrollY + 120; // offset for sticky header
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ---------- CONTACT FORM VALIDATION ----------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();  // block actual submit for demo

    // get fields
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    // error containers
    const nameErr = document.getElementById('nameError');
    const emailErr = document.getElementById('emailError');
    const messageErr = document.getElementById('messageError');

    // reset errors
    [nameErr, emailErr, messageErr].forEach(el => el.textContent = '');
    let isValid = true;

    // 1. name validation
    if (!name.value.trim()) {
      nameErr.textContent = 'Full name is required.';
      isValid = false;
    } else if (name.value.trim().length < 2) {
      nameErr.textContent = 'Name must be at least 2 characters.';
      isValid = false;
    }

    // 2. email validation (basic)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      emailErr.textContent = 'Email address is required.';
      isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      emailErr.textContent = 'Enter a valid email (e.g., name@domain.com).';
      isValid = false;
    }

    // 3. message validation
    if (!message.value.trim()) {
      messageErr.textContent = 'Message cannot be empty.';
      isValid = false;
    } else if (message.value.trim().length < 10) {
      messageErr.textContent = 'Please write at least 10 characters.';
      isValid = false;
    }

    // if everything is ok – show success (simulate)
    if (isValid) {
      // you could actually send via fetch, but we show alert for demonstration
      alert(`✨ Thank you ${name.value.split(' ')[0]}! Your message has been sent (demo).`);
      contactForm.reset();
    } else {
      // optional: scroll to first error softly
      const firstError = document.querySelector('.error-message:not(:empty)');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
}

// small extra: smooth scroll for older browsers (already using css scroll-behavior, but this ensures any anchor click)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault(); // prevent only if target exists to avoid conflict with css smooth
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});