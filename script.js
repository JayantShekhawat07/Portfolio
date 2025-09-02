// Contact form dummy submit
const form = document.getElementById('contactForm');
form.addEventListener('submit', e=>{
  e.preventDefault();
  alert('Message sent! ✅');
  form.reset();
});
