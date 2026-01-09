document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = '';

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = 'Please complete all fields.';
    return;
  }
  // Basic email pattern
  const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOK) {
    status.textContent = 'Enter a valid email address.';
    return;
  }

  // Simulate send
  status.textContent = 'Sending...';
  setTimeout(() => {
    status.textContent = 'Thanks — your message has been received (demo).';
    form.reset();
  }, 800);
});

// FAQ interactivity
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
  });
});