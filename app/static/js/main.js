const tbtn = document.getElementById('themeToggle');
const body = document.getElementById('body');
if (localStorage.getItem('pd_theme') === 'dark') body.classList.add('dark');
tbtn && tbtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('pd_theme', body.classList.contains('dark') ? 'dark' : 'light');
});

document.addEventListener('click', function(e){
  if (e.target && e.target.classList.contains('toggle-pw')) {
    const input = document.querySelector(e.target.dataset.target);
    if (!input) return;
    input.type = (input.type === 'password') ? 'text' : 'password';
    e.target.textContent = input.type === 'password' ? '👁️' : '🙈';
  }
});
