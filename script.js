const button = document.getElementById('cta');
const status = document.getElementById('status');

button.addEventListener('click', () => {
  const now = new Date();
  status.textContent = `Button clicked at ${now.toLocaleTimeString()}.`;
});
