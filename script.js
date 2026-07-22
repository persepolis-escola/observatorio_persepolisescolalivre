document.getElementById('year').textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.background = window.scrollY > 24
    ? 'rgba(5,5,5,.94)'
    : 'rgba(5,5,5,.76)';
});
