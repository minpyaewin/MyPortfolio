// ===== THEME TOGGLE =====
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeToggle');
    if (body.classList.contains('dark')) {
        body.classList.replace('dark', 'light');
        btn.textContent = '☾ Dark';
    } else {
        body.classList.replace('light', 'dark');
        btn.textContent = '☀ Light';
    }
}

// ===== STICKY NAV =====
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));