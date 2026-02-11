/**
 * STACKLY SaaS Landing Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });








    // 2. Scroll Reveal Animations
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Trigger counters inside the revealed section
                entry.target.querySelectorAll('.counter').forEach(counter => {
                    if (!counter.classList.contains('animated')) {
                        animateCounter(counter);
                        counter.classList.add('animated');
                    }
                });
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .growth-visual').forEach(el => {
        revealObserver.observe(el);
    });

    // Handle hero counters on immediate load
    document.querySelectorAll('.hero .counter').forEach(counter => {
        setTimeout(() => animateCounter(counter), 800);
        counter.classList.add('animated');
    });

    // 3. Counter Animation Function
    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-target'));
        const duration = 2000; // ms
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out quintic
            const easedProgress = 1 - Math.pow(1 - progress, 5);
            const current = easedProgress * target;

            if (target % 1 !== 0) {
                el.innerText = '$' + current.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            } else {
                el.innerText = '$' + Math.floor(current).toLocaleString('en-US');
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // 4. Smooth Mouse Parallax with Center-Based Tracking
    const visualArea = document.querySelector('.hero-visuals');
    const outcomeCard = document.querySelector('.outcome-card');
    const incomeCard = document.querySelector('.income-card');
    const profileCard = document.querySelector('.profile-card');

    // Detect touch devices and disable parallax on mobile
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (visualArea && !isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
            // Calculate distance from center of viewport
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            // Get mouse position relative to center
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            // Apply different depth multipliers for 3D layering effect
            // Divide by higher values (40-50) to limit movement to 10-20px max
            if (outcomeCard) {
                const moveX = mouseX / 40;
                const moveY = mouseY / 40;
                outcomeCard.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }

            if (incomeCard) {
                const moveX = mouseX / 50 * 0.7; // Slower, different direction
                const moveY = mouseY / 50 * 0.7;
                incomeCard.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
            }

            if (profileCard) {
                const moveX = mouseX / 45 * 1.3; // Faster for more depth
                const moveY = mouseY / 45 * 0.5;
                profileCard.style.transform = `translate(${moveX}px, ${-moveY}px)`;
            }
        });
    }

    // 5. Custom Magnetic Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.translate = `${posX}px ${posY}px`;

            cursorOutline.animate({
                translate: `${posX - 15}px ${posY - 15}px`
            }, { duration: 400, fill: "forwards" });

            // Show cursor on first movement
            cursorDot.style.opacity = '1';
            cursorOutline.style.opacity = '1';
        });

        const interactives = document.querySelectorAll('a, button, .feature-card, .ui-card');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('cursor-hover'));
        });
    }

    // 6. Improved Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && mobileMenu) {
        // Close mobile menu function
        const closeMenu = () => {
            mobileMenu.classList.remove('active');
            mobileToggle.innerHTML = '<i class="ph ph-list"></i>'; // Change icon back to list
        };

        // Toggle mobile menu open/close
        mobileToggle.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                // Menu is open, close it
                closeMenu();
            } else {
                // Menu is closed, open it
                mobileMenu.classList.add('active');
                mobileToggle.innerHTML = '<i class="ph ph-x"></i>'; // Change icon to X
            }
        });

        // Close button
        if (mobileClose) {
            mobileClose.addEventListener('click', closeMenu);
        }

        // Close menu when clicking on links
        document.querySelectorAll('.mobile-nav-links a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close menu when clicking outside
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                closeMenu();
            }
        });

        // Close on Escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMenu();
            }
        });
    }


    // 7. 3D Card Tilt Effect
    const cardContainer = document.querySelector('.card-3d-container');
    const stacklyCard = document.querySelector('.stackly-card');

    if (cardContainer && stacklyCard) {
        cardContainer.addEventListener('mousemove', (e) => {
            const rect = cardContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;

            stacklyCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        cardContainer.addEventListener('mouseleave', () => {
            stacklyCard.style.transform = `rotateX(0) rotateY(0)`;
        });
    }

    // 8. Mobile App Scroll Parallax
    const appSection = document.querySelector('.mobile-app');
    const transactions = document.querySelector('.app-transactions');

    if (appSection && transactions) {
        window.addEventListener('scroll', () => {
            const rect = appSection.getBoundingClientRect();
            const winHeight = window.innerHeight;

            if (rect.top < winHeight && rect.bottom > 0) {
                const scrolled = (winHeight - rect.top) / (winHeight + rect.height);
                const translateY = 100 - (scrolled * 200);
                transactions.style.transform = `translateY(${translateY}px)`;
            }
        });
    }

    // 9. Hero Slider Logic
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;
    const slideInterval = 5000;

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        let slideTimer = setInterval(nextSlide, slideInterval);

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                clearInterval(slideTimer);
                currentSlide = parseInt(dot.getAttribute('data-index'));
                showSlide(currentSlide);
                slideTimer = setInterval(nextSlide, slideInterval);
            });
        });
    }

    // 10. Smooth Header Reveals (Replacing Scramble)
    const kineticHeaders = document.querySelectorAll('.kinetic-header');

    if (kineticHeaders.length > 0) {
        kineticHeaders.forEach(header => {
            // Set initial state
            gsap.set(header, { opacity: 0, y: 30 });

            ScrollTrigger.create({
                trigger: header,
                start: "top 85%",
                onEnter: () => {
                    gsap.to(header, {
                        opacity: 1,
                        y: 0,
                        duration: 1.2,
                        ease: "power3.out",
                        overwrite: "auto"
                    });
                }
            });
        });
    }

    // 11. Testimonials Slider Logic
    const quoteItems = document.querySelectorAll('.testimonial-quote-item');
    const photoSlides = document.querySelectorAll('.photo-slide');
    const tDots = document.querySelectorAll('.t-dot');
    let currentT = 0;
    const tInterval = 6000;

    if (quoteItems.length > 0) {
        function showTestimonial(index) {
            // Remove active and next classes
            quoteItems.forEach(item => item.classList.remove('active'));
            photoSlides.forEach(slide => {
                slide.classList.remove('active');
                slide.classList.remove('next');
            });
            tDots.forEach(dot => dot.classList.remove('active'));

            // Add active classes
            quoteItems[index].classList.add('active');
            photoSlides[index].classList.add('active');
            tDots[index].classList.add('active');

            // Handle "next" slide preview effect
            const nextIndex = (index + 1) % photoSlides.length;
            photoSlides[nextIndex].classList.add('next');

            // Premium GSAP animation for the content
            gsap.fromTo(quoteItems[index].querySelector('.quote-title'),
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
            );

            gsap.fromTo(quoteItems[index].querySelector('.quote-text'),
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out" }
            );

            gsap.fromTo(quoteItems[index].querySelector('.quote-author'),
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.6, delay: 0.4, ease: "power3.out" }
            );
        }

        function nextTestimonial() {
            currentT = (currentT + 1) % quoteItems.length;
            showTestimonial(currentT);
        }

        let tTimer = setInterval(nextTestimonial, tInterval);

        tDots.forEach(dot => {
            dot.addEventListener('click', () => {
                clearInterval(tTimer);
                currentT = parseInt(dot.getAttribute('data-index'));
                showTestimonial(currentT);
                tTimer = setInterval(nextTestimonial, tInterval);
            });
        });

        // Initialize first slide with preview
        showTestimonial(0);
    }

    // 12. PayOne Features Counter Animation
    function animatePayOneCounter(elementId, targetValue, suffix = '', duration = 2000) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startValue = 0;
        const startTime = performance.now();

        // Parse target value (handle 'k' suffix)
        let numericTarget = targetValue;
        if (typeof targetValue === 'string' && targetValue.includes('k')) {
            numericTarget = parseFloat(targetValue) * 1000;
        }

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation (ease out quart)
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = startValue + (numericTarget - startValue) * easeOutQuart;

            // Format the display value
            let displayValue;
            if (suffix === '%') {
                displayValue = Math.floor(currentValue) + '%';
            } else if (targetValue.toString().includes('k')) {
                displayValue = (currentValue / 1000).toFixed(1) + 'k';
            } else {
                displayValue = Math.floor(currentValue);
            }

            element.textContent = displayValue;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Observe PayOne section and trigger counters when visible
    const payoneSection = document.querySelector('.payone-features');
    if (payoneSection) {
        const payoneObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate success rate to 99%
                    animatePayOneCounter('payoneSuccessRate', 99, '%', 2000);

                    // Animate banking cards to 4.5k
                    animatePayOneCounter('payoneBankingCards', '4.5k', '', 2000);

                    // Unobserve after animation starts
                    payoneObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        payoneObserver.observe(payoneSection);
    }

    // 13. Why Choose Us Scroll Reveal Animation
    const whyChooseSection = document.querySelector('.why-choose-us-section');
    if (whyChooseSection) {
        const whyElements = whyChooseSection.querySelectorAll('.why-fade-in, .why-slide-up');

        const whyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Staggered animation
                    const elements = Array.from(whyElements);

                    elements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('why-active');
                        }, index * 150); // 150ms delay between each element
                    });

                    // Unobserve after animation
                    whyObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        whyObserver.observe(whyChooseSection);
    }

    // 14. Goals & CTA Section Scroll Reveal Animation
    const goalsSection = document.querySelector('.goals-cta-section');
    if (goalsSection) {
        const goalsBanner = goalsSection.querySelector('.goals-fade-in');
        const goalsHeader = goalsSection.querySelector('.goals-slide-up');
        const goalsCards = goalsSection.querySelectorAll('.goals-card-reveal');

        const goalsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate banner
                    if (goalsBanner) {
                        goalsBanner.classList.add('goals-active');
                    }

                    // Animate header
                    setTimeout(() => {
                        if (goalsHeader) {
                            goalsHeader.classList.add('goals-active');
                        }
                    }, 200);

                    // Staggered card animation
                    goalsCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('goals-active');
                        }, 400 + (index * 200)); // 200ms delay between each card
                    });

                    // Unobserve after animation
                    goalsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        goalsObserver.observe(goalsSection);
    }

    // 15. Simplified Banking Hero GSAP Animations
    const simplifiedHero = document.querySelector('.simplified-hero');
    if (simplifiedHero) {
        const headline = simplifiedHero.querySelector('.hero-headline');
        const mainImage = simplifiedHero.querySelector('.hero-main-image');
        const leftCards = simplifiedHero.querySelectorAll('.floating-cards-left .dashboard-card');
        const rightCards = simplifiedHero.querySelectorAll('.floating-cards-right .dashboard-card');

        // Entrance Timeline
        const heroTl = gsap.timeline({
            scrollTrigger: {
                trigger: simplifiedHero,
                start: "top 70%",
                toggleActions: "play none none none"
            }
        });

        heroTl.from(headline, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        })
            .from(mainImage, {
                scale: 0.9,
                opacity: 0,
                duration: 1,
                ease: "back.out(1.7)"
            }, "-=0.6")
            .from(leftCards, {
                x: -100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            }, "-=0.8")
            .from(rightCards, {
                x: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            }, "-=0.8");

        // Continuous Floating Animations
        const allFloatingCards = simplifiedHero.querySelectorAll('.dashboard-card');
        allFloatingCards.forEach((card, index) => {
            gsap.to(card, {
                y: index % 2 === 0 ? -15 : 15, // Alternating directions
                duration: 2 + (index * 0.5), // Varied speeds
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: index * 0.3 // Varied starts
            });
        });
    }

});






