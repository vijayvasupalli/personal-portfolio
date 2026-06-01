// Theme toggle
  function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    if (body.getAttribute('data-theme') === 'dark') {
      body.setAttribute('data-theme', 'light');
      icon.textContent = '🌙';
    } else {
      body.setAttribute('data-theme', 'dark');
      icon.textContent = '☀️';
    }
  }

  // Mobile menu
  function toggleMenu() {
    document.getElementById('mobile-menu').classList.toggle('open');
  }
  function closeMenu() {
    document.getElementById('mobile-menu').classList.remove('open');
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // Project filter
  document.getElementById('filter-btns').addEventListener('click', e => {
    if (!e.target.matches('.filter-btn')) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const filter = e.target.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? '' : 'none';
    });
  });

  // Contact form
  function handleSubmit(e) {
    e.preventDefault();
    document.getElementById('contact-form').style.opacity = '0.5';
    setTimeout(() => {
      document.getElementById('contact-form').reset();
      document.getElementById('contact-form').style.opacity = '1';
      document.getElementById('form-success').style.display = 'block';
      setTimeout(() => { document.getElementById('form-success').style.display = 'none'; }, 4000);
    }, 800);
  }