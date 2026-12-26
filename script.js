const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav-links');

function setMenuOpen(isOpen) {
    if (!navToggle || !nav) return;
    nav.classList.toggle('active', isOpen);
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.classList.toggle('nav-open', isOpen);
}

if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
        setMenuOpen(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
        if (!nav.classList.contains('active')) return;
        if (nav.contains(event.target) || navToggle.contains(event.target)) return;
        setMenuOpen(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 980) setMenuOpen(false);
    });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const navbar = document.querySelector('.navbar');
        const offset = navbar ? navbar.offsetHeight + 8 : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function updateNavbarTheme() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const light = currentTheme() === 'light';
    const scrolled = window.scrollY > 100;
    navbar.style.background = light
        ? (scrolled ? 'rgba(255, 255, 255, 0.94)' : 'rgba(244, 247, 251, 0.9)')
        : (scrolled ? 'rgba(10, 25, 47, 0.95)' : 'rgba(10, 25, 47, 0.85)');
    navbar.style.backdropFilter = 'blur(10px)';
}

window.addEventListener('scroll', updateNavbarTheme);

const textElement = document.querySelector('.typing-text');
let typingTimer = null;

function restartTyping(nextText) {
    if (!textElement) return;
    if (typingTimer) {
        clearTimeout(typingTimer);
        typingTimer = null;
    }
    const text = nextText || textElement.textContent;
    textElement.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            textElement.textContent += text.charAt(i);
            i++;
            typingTimer = setTimeout(typeWriter, 100);
        }
    }

    typeWriter();
}

window.restartTyping = restartTyping;
restartTyping(textElement ? textElement.textContent : '');

function updateThemeIcon(theme, icon) {
    if (!icon) return;
    if (theme === 'light') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

function applyTheme(theme) {
    const nextTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeIcon(nextTheme, document.querySelector('.theme-toggle i'));
    updateNavbarTheme();
}

function markMediaLoaded(img) {
    const frame = img.closest('.profile-image, .mockup-scene');
    if (frame) frame.classList.add('is-loaded');
}

function watchMediaFrames() {
    document.querySelectorAll('.profile-image img, .mockup-scene img').forEach((img) => {
        if (img.complete && img.naturalWidth > 0) {
            markMediaLoaded(img);
            return;
        }
        img.addEventListener('load', () => markMediaLoaded(img), { once: true });
        img.addEventListener('error', () => markMediaLoaded(img), { once: true });
    });
}

function hidePageLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader || loader.classList.contains('is-done')) return;
    loader.classList.add('is-done');
}

function initPageLoader() {
    const profile = document.querySelector('.profile-image img');
    const finish = () => hidePageLoader();

    if (!profile || (profile.complete && profile.naturalWidth > 0)) {
        finish();
        return;
    }

    profile.addEventListener('load', finish, { once: true });
    profile.addEventListener('error', finish, { once: true });
    window.addEventListener('load', finish, { once: true });
    setTimeout(finish, 1800);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            applyTheme(currentTheme() === 'light' ? 'dark' : 'light');
        });
    }

    watchMediaFrames();
    initPageLoader();
});
