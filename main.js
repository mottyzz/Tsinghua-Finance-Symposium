const toggle = document.querySelector('.toggle');
const links = document.getElementById('nav');
function menu(value) {
  toggle.setAttribute('aria-expanded', String(value));
  links.classList.toggle('open', value);
}
toggle.addEventListener('click', () => menu(!links.classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener('click', e => {
  if (!toggle.contains(e.target) && links.classList.contains('open')) menu(false);
});
document.querySelectorAll('[data-print]').forEach(el => el.addEventListener('click', () => window.print()));
document.querySelectorAll('[data-copy]').forEach(el => el.addEventListener('click', async () => {
  const field = document.querySelector('#address');
  const status = document.querySelector('#copied');
  try {
    await navigator.clipboard.writeText(field.textContent.trim());
    status.textContent = 'Address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(field);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = 'Select Copy to finish.';
  }
  setTimeout(() => { status.textContent = ''; }, 4800);
}));
