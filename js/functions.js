// دوال التحريك والتأثيرات
const animationFunctions = {
    initializeAOS() {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    },

    initializeTypeWriter(element, texts, speed = 100) {
        let textIndex = 0;
        let charIndex = 0;

        function type() {
            if (textIndex < texts.length) {
                if (charIndex < texts[textIndex].length) {
                    element.textContent += texts[textIndex].charAt(charIndex);
                    charIndex++;
                    setTimeout(type, speed);
                } else {
                    setTimeout(erase, 2000);
                }
            }
        }

        function erase() {
            if (charIndex > 0) {
                element.textContent = texts[textIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, speed / 2);
            } else {
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500);
            }
        }

        type();
    }
};

// دوال التفاعل مع المستخدم
const userInteractionFunctions = {
    initializeThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
        });
    },

    initializeSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }
};

// دوال المشاريع
const projectsFunctions = {
    initializeProjectFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                projectCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
};

export { animationFunctions, userInteractionFunctions, projectsFunctions };