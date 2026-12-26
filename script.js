// Navigation Menu Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger && nav) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Submission
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert(document.documentElement.lang === 'en' ? 'Message sent successfully!' : 'تم إرسال الرسالة بنجاح!');
    form.reset();
});

// Scroll Animation
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = '#1a252f';
    } else {
        navbar.style.background = '#2c3e50';
    }
});

// Animate skill bars
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true
    });
    
    // Skill bars animation
    document.addEventListener('DOMContentLoaded', function() {
        // تفعيل المهارات
        const progressBars = document.querySelectorAll('.progress');
        
        function setProgress(progressBar) {
            const progress = progressBar.getAttribute('data-progress');
            progressBar.style.setProperty('--width', progress + '%');
        }
        
        // تفعيل المهارات عند التمرير
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = entry.target.querySelectorAll('.progress');
                    progressBars.forEach(setProgress);
                }
            });
        }, { threshold: 0.5 });
        
        // مراقبة أقسام المهارات
        document.querySelectorAll('.skills-category').forEach(section => {
            observer.observe(section);
        });
        
        // تفعيل أولي للمهارات المرئية
        progressBars.forEach(bar => {
            if (isElementInViewport(bar)) {
                setProgress(bar);
            }
        });
    });
});
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(42, 45, 62, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.backdropFilter = 'none';
    }
});

// Typing animation for hero text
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

// Theme Switcher
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme, themeIcon);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme, themeIcon);
        });
    }
});

function updateThemeIcon(theme, icon) {
    if (theme === 'light') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}