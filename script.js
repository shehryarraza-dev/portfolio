const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

history.scrollRestoration = 'manual';

window.addEventListener('beforeunload', () => {
  sessionStorage.setItem('portfolio-scroll-position', String(window.scrollY));
});

const resetPagePosition = () => {
  const savedPosition = Number(sessionStorage.getItem('portfolio-scroll-position') || 0);
  sessionStorage.removeItem('portfolio-scroll-position');
  if (window.location.hash) {
    window.history.replaceState(null, document.title, `${window.location.pathname}${window.location.search}`);
  }
  if (savedPosition > 0) {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, savedPosition);
    window.requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = 'smooth';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => { document.documentElement.style.scrollBehavior = ''; }, 900);
    });
  } else {
    window.scrollTo(0, 0);
  }
};

window.addEventListener('pageshow', resetPagePosition);

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
