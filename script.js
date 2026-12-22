document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initTypingEffect();
    initOrbitAnimations();
    initSmoothScroll();
    initSectionAnimations();
    initContactForm();
});

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    if (navbar) {
        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 12);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, {
        threshold: 0.35,
        rootMargin: '-80px 0px -80px 0px'
    });

    sections.forEach(section => observer.observe(section));
}

function initTypingEffect() {
    const typingText = document.getElementById('typing-text');
    if (!typingText) return;

    const phrases = ['Web Developer', 'Cybersecurity Student', 'Problem Solver', 'Code Explorer', 'Innovator'];
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[currentPhraseIndex];
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = 48;
        } else {
            typingText.textContent = currentPhrase.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 95;
        }

        if (!isDeleting && currentCharIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1900;
        } else if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
            typingSpeed = 450;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
}

function initOrbitAnimations() {
    const planets = document.querySelectorAll('.random-orbit');
    if (!planets.length) return;

    const getRadii = () => {
        const width = window.innerWidth;
        if (width <= 480) return [82, 115];
        if (width <= 768) return [95, 135];
        if (width <= 1024) return [130, 165];
        return [130, 195];
    };

    const styleEl = document.createElement('style');
    document.head.appendChild(styleEl);

    const meta = Array.from(planets).map((planet, index) => {
        const ring = index < 3 ? 0 : 1;
        const siblings = ring === 0 ? 3 : planets.length - 3;
        const siblingIndex = ring === 0 ? index : index - 3;
        const startAngle = (360 / siblings) * siblingIndex;
        const duration = ring === 0 ? 22 : 34;
        const direction = ring === 0 ? 'normal' : 'reverse';
        return { planet, ring, startAngle, duration, direction, name: `orbit-${index}` };
    });

    const applyOrbits = () => {
        const radii = getRadii();
        let css = '';
        meta.forEach(item => {
            const radius = radii[item.ring];
            css += `@keyframes ${item.name} {
                from { transform: rotate(${item.startAngle}deg) translateX(${radius}px) rotate(-${item.startAngle}deg); }
                to { transform: rotate(${item.startAngle + 360}deg) translateX(${radius}px) rotate(-${item.startAngle + 360}deg); }
            }\n`;
            item.planet.style.animation = `${item.name} ${item.duration}s linear infinite ${item.direction}`;
        });
        styleEl.textContent = css;
    };

    applyOrbits();

    planets.forEach(planet => {
        planet.addEventListener('mouseenter', () => {
            planet.style.animationPlayState = 'paused';
        });
        planet.addEventListener('mouseleave', () => {
            planet.style.animationPlayState = 'running';
        });
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(applyOrbits, 150);
    });
}

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 76;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });
}

function initSectionAnimations() {
    const elements = document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-in-up');
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translate(0, 0)';
                elementObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(element => elementObserver.observe(element));
}

function initContactForm() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("QlhsnBaSPaSssqP7J");
    }

    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            if (typeof emailjs === 'undefined') {
                alert("Email service is currently unavailable. Please email douaaessaqy@gmail.com directly.");
                return;
            }
            emailjs.sendForm("service_84u638e", "template_duhdl7q", this)
                .then(() => {
                    alert("Message sent successfully!");
                    form.reset();
                })
                .catch((error) => {
                    console.error(error);
                    alert("Failed to send message. Please try again later.");
                });
        });
    }
}
