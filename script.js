/**
 * Portfolio Website JavaScript
 * Handles all interactive functionality including navigation,
 * animations, form validation, and smooth scrolling.
 */

(function() {
    'use strict';

    /* ==========================================================================
       DOM Elements
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');
    const contactForm = document.getElementById('contact-form');
    const typedText = document.getElementById('typed-text');
    const fadeElements = document.querySelectorAll('.fade-in');

    /* ==========================================================================
       Typing Animation Configuration
       ========================================================================== */
    const typingConfig = {
        strings: [
            'Computer Science Student',
            'Full Stack Developer',
            'AI Enthusiast',
            'Problem Solver',
            'Tech Innovator'
        ],
        typeSpeed: 80,
        deleteSpeed: 50,
        pauseDelay: 2000,
        loop: true
    };

    /* ==========================================================================
       Mobile Navigation
       ========================================================================== */
    function toggleMobileNav() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileNav() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', toggleMobileNav);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') &&
            !navMenu.contains(e.target) &&
            !navToggle.contains(e.target)) {
            closeMobileNav();
        }
    });

    /* ==========================================================================
       Smooth Scrolling for Navigation Links
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       Active Navigation Highlight on Scroll
       ========================================================================== */
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    /* ==========================================================================
       Navbar Background on Scroll
       ========================================================================== */
    function updateNavbarStyle() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    /* ==========================================================================
       Back to Top Button Visibility
       ========================================================================== */
    function updateBackToTopVisibility() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       Typing Animation
       ========================================================================== */
    function initTypingAnimation() {
        if (!typedText) return;

        let stringIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentString = typingConfig.strings[stringIndex];

            if (isDeleting) {
                typedText.textContent = currentString.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedText.textContent = currentString.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeDelay = isDeleting ? typingConfig.deleteSpeed : typingConfig.typeSpeed;

            if (!isDeleting && charIndex === currentString.length) {
                typeDelay = typingConfig.pauseDelay;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                stringIndex = (stringIndex + 1) % typingConfig.strings.length;
                typeDelay = 500;
            }

            setTimeout(type, typeDelay);
        }

        type();
    }

    /* ==========================================================================
       Scroll Reveal Animation (Fade-in on Scroll)
       ========================================================================== */
    function initScrollReveal() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        fadeElements.forEach(element => {
            observer.observe(element);
        });
    }

    /* ==========================================================================
       Contact Form Validation
       ========================================================================== */
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(inputId, message) {
        const errorElement = document.getElementById(`${inputId}-error`);
        const inputElement = document.getElementById(inputId);

        if (errorElement) {
            errorElement.textContent = message;
        }
        if (inputElement) {
            inputElement.classList.add('error');
        }
    }

    function clearError(inputId) {
        const errorElement = document.getElementById(`${inputId}-error`);
        const inputElement = document.getElementById(inputId);

        if (errorElement) {
            errorElement.textContent = '';
        }
        if (inputElement) {
            inputElement.classList.remove('error');
        }
    }

    function validateForm() {
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        // Clear previous errors
        clearError('name');
        clearError('email');
        clearError('subject');
        clearError('message');

        // Validate name
        if (!name.value.trim()) {
            showError('name', 'Please enter your name');
            isValid = false;
        } else if (name.value.trim().length < 2) {
            showError('name', 'Name must be at least 2 characters');
            isValid = false;
        }

        // Validate email
        if (!email.value.trim()) {
            showError('email', 'Please enter your email');
            isValid = false;
        } else if (!validateEmail(email.value.trim())) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }

        // Validate subject
        if (!subject.value.trim()) {
            showError('subject', 'Please enter a subject');
            isValid = false;
        } else if (subject.value.trim().length < 3) {
            showError('subject', 'Subject must be at least 3 characters');
            isValid = false;
        }

        // Validate message
        if (!message.value.trim()) {
            showError('message', 'Please enter your message');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            showError('message', 'Message must be at least 10 characters');
            isValid = false;
        }

        return isValid;
    }

    if (contactForm) {
        // Real-time validation on blur
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', () => {
                const inputId = input.id;
                clearError(inputId);

                if (inputId === 'name') {
                    if (!input.value.trim()) {
                        showError('name', 'Please enter your name');
                    } else if (input.value.trim().length < 2) {
                        showError('name', 'Name must be at least 2 characters');
                    }
                } else if (inputId === 'email') {
                    if (!input.value.trim()) {
                        showError('email', 'Please enter your email');
                    } else if (!validateEmail(input.value.trim())) {
                        showError('email', 'Please enter a valid email address');
                    }
                } else if (inputId === 'subject') {
                    if (!input.value.trim()) {
                        showError('subject', 'Please enter a subject');
                    } else if (input.value.trim().length < 3) {
                        showError('subject', 'Subject must be at least 3 characters');
                    }
                } else if (inputId === 'message') {
                    if (!input.value.trim()) {
                        showError('message', 'Please enter your message');
                    } else if (input.value.trim().length < 10) {
                        showError('message', 'Message must be at least 10 characters');
                    }
                }
            });

            // Clear error on focus
            input.addEventListener('focus', () => {
                clearError(input.id);
            });
        });

        // Form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const statusElement = document.getElementById('form-status');

            if (validateForm()) {
                // Simulate form submission
                statusElement.textContent = 'Sending message...';
                statusElement.className = 'form-status';

                setTimeout(() => {
                    statusElement.textContent = 'Message sent successfully! I will get back to you soon.';
                    statusElement.className = 'form-status success';
                    contactForm.reset();

                    // Clear success message after 5 seconds
                    setTimeout(() => {
                        statusElement.textContent = '';
                        statusElement.className = 'form-status';
                    }, 5000);
                }, 1500);
            } else {
                statusElement.textContent = 'Please fix the errors above.';
                statusElement.className = 'form-status error';
            }
        });
    }

    /* ==========================================================================
       Scroll Event Handler (Throttled)
       ========================================================================== */
    let scrollTimeout;
    function handleScroll() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }

        scrollTimeout = window.requestAnimationFrame(() => {
            updateNavbarStyle();
            updateActiveNav();
            updateBackToTopVisibility();
        });
    }

    /* ==========================================================================
       Initialize Everything
       ========================================================================== */
    function init() {
        // Set initial navbar state
        updateNavbarStyle();
        updateActiveNav();
        updateBackToTopVisibility();

        // Initialize features
        initTypingAnimation();
        initScrollReveal();

        // Add scroll listener
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Add resize listener for mobile nav
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMobileNav();
            }
        });
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
