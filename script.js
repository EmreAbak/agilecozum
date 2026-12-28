document.addEventListener('DOMContentLoaded', () => {
    // 1. STATS COUNTER ANIMATION
    const statsSection = document.querySelector('.stats-mega-section');
    if (statsSection) {
        const counters = statsSection.querySelectorAll('.stat-mega-number');
        const speed = 100;

        const animateCounters = () => {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                let count = 0;
                const inc = target / speed;

                const updateCount = () => {
                    if (count < target) {
                        count += inc;
                        counter.innerText = Math.ceil(count);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    }

    // 2. VALUE ENGINE ANIMATION
    const valueEngineSection = document.querySelector('.value-engine-section');
    if (valueEngineSection) {
        const valueEngineObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-animated');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });
        valueEngineObserver.observe(valueEngineSection);
    }

    // 3. GENERAL SCROLL-TRIGGERED REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        revealElements.forEach(el => revealObserver.observe(el));
    }

    // 4. ENHANCED CAROUSEL ENGINE WITH AUTO-PLAY (Projects & Hero)
    const carousels = document.querySelectorAll('.project-carousel-section, #heroCarousel');
    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevArrow = carousel.querySelector('.carousel-arrow.prev-arrow, .carousel-button.prev');
        const nextArrow = carousel.querySelector('.carousel-arrow.next-arrow, .carousel-button.next');
        let currentIndex = 0;
        let autoPlayInterval = null;
        const isHeroCarousel = carousel.id === 'heroCarousel';
        const autoPlayDelay = 5000; // 5 seconds

        function showSlide(index, direction = 'next') {
            slides.forEach((slide, i) => {
                // Remove all classes first
                slide.classList.remove('active', 'slide-out-left', 'slide-in-right');

                if (i === index) {
                    // The slide becoming active
                    slide.classList.add('active');
                } else if (slide.classList.contains('active')) {
                    // The slide being replaced
                    if (direction === 'next') {
                        slide.classList.add('slide-out-left');
                    } else {
                        slide.classList.add('slide-in-right');
                    }
                }
            });
        }

        function showNextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex, 'next');
        }

        function showPrevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex, 'prev');
        }

        function startAutoPlay() {
            if ((isHeroCarousel || carousel.classList.contains('project-carousel-section')) && slides.length > 1) {
                autoPlayInterval = setInterval(showNextSlide, autoPlayDelay);
            }
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
                autoPlayInterval = null;
            }
        }

        function restartAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        // Manual navigation with auto-play restart
        if (prevArrow && nextArrow) {
            prevArrow.addEventListener('click', () => {
                showPrevSlide();
                restartAutoPlay();
            });
            nextArrow.addEventListener('click', () => {
                showNextSlide();
                restartAutoPlay();
            });
        }

        // Pause on hover
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);

        // Initialize
        if (slides.length > 0) {
            showSlide(currentIndex);
            startAutoPlay();
        }
    });

    // Services Tab Interface Logic
    const tabButtons = document.querySelectorAll('.tab-nav-item');
    const tabPanels = document.querySelectorAll('.tab-panel');

    if (tabButtons.length > 0 && tabPanels.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');

                // Update Button Active State
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update Panel Active State
                tabPanels.forEach(panel => {
                    panel.classList.remove('active');
                    if (panel.id === targetTab) {
                        panel.classList.add('active');
                    }
                });
            });
        });
    }

    // Insight Section Background Flow Effect
    const insightSections = document.querySelectorAll('.insight-bg-transition');
    if (insightSections.length > 0) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + (window.innerHeight / 2);

            insightSections.forEach((section, index) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                    // Transition effect based on section index
                    if (index % 2 === 0) {
                        section.style.backgroundColor = 'var(--bg-secondary)';
                    } else {
                        section.style.backgroundColor = 'var(--bg-tertiary)';
                    }
                }
            });
        });
    }

    // 5. IMAGE MODAL
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.querySelector('.modal .close-button');
    const openModalButtons = document.querySelectorAll('.carousel-image');

    if (modal && modalImage && closeModal && openModalButtons.length > 0) {
        openModalButtons.forEach(image => {
            image.addEventListener('click', (e) => {
                e.preventDefault(); // Optional for images, but good practice if wrapped in link
                modal.style.display = 'block';
                modalImage.src = image.src;
            });
        });

        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // 6. HEADER HIDE/SHOW ON SCROLL
    let lastScrollY = window.scrollY;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > header.offsetHeight) {
            // Scrolling down and scrolled past header height
            header.classList.add('header-hidden');
        } else {
            // Scrolling up or at the top of the page
            header.classList.remove('header-hidden');
        }
        lastScrollY = window.scrollY;
    });

    // 7. INTERACTIVE BUBBLES
    const bubbles = document.querySelectorAll('.hero-bubbles .bubble');
    const heroBubblesContainer = document.querySelector('.hero-bubbles');

    if (heroBubblesContainer && bubbles.length > 0) {
        // Initial positioning based on container size, then let JS handle
        bubbles.forEach(bubble => {
            bubble.style.position = 'absolute'; // Ensure absolute positioning
        });

        // Function to get current position of a bubble
        const getBubblePosition = (bubbleElement) => {
            const style = window.getComputedStyle(bubbleElement);
            return {
                left: parseFloat(style.left),
                top: parseFloat(style.top),
                width: bubbleElement.offsetWidth,
                height: bubbleElement.offsetHeight
            };
        };

        const bubbleData = [];
        const repulsionForce = 0.5; // How strongly bubbles repel each other
        const friction = 0.98; // Slows bubbles down over time
        const mouseRepulsion = 1.5; // How strongly mouse repels bubbles
        const maxSpeed = 3; // Max speed for bubbles

        bubbles.forEach(bubble => {
            const size = bubble.offsetWidth;
            bubbleData.push({
                element: bubble,
                // Initial random position within container
                x: Math.random() * (heroBubblesContainer.offsetWidth - size),
                y: Math.random() * (heroBubblesContainer.offsetHeight - size),
                vx: (Math.random() - 0.5) * 0.5, // Initial slow random velocity
                vy: (Math.random() - 0.5) * 0.5,
                isDragging: false,
                offsetX: 0,
                offsetY: 0,
                size: size,
                radius: size / 2
            });
        });

        heroBubblesContainer.addEventListener('mousedown', e => {
            const targetBubble = bubbleData.find(b => b.element === e.target);
            if (targetBubble) {
                targetBubble.isDragging = true;
                const rect = heroBubblesContainer.getBoundingClientRect();
                targetBubble.offsetX = e.clientX - rect.left - targetBubble.x;
                targetBubble.offsetY = e.clientY - rect.top - targetBubble.y;
                targetBubble.element.style.cursor = 'grabbing';
            }
        });

        document.addEventListener('mouseup', () => {
            bubbleData.forEach(b => {
                b.isDragging = false;
                b.element.style.cursor = 'grab';
            });
        });

        document.addEventListener('mousemove', e => {
            const rect = heroBubblesContainer.getBoundingClientRect();
            let mouseX = e.clientX - rect.left;
            let mouseY = e.clientY - rect.top;

            bubbleData.forEach(bubble => {
                if (bubble.isDragging) {
                    bubble.x = mouseX - bubble.offsetX;
                    bubble.y = mouseY - bubble.offsetY;
                    bubble.vx = 0; // Stop autonomous movement when dragging
                    bubble.vy = 0;
                } else {
                    // Apply mouse repulsion to non-dragging bubbles
                    const dx = bubble.x + bubble.radius - mouseX;
                    const dy = bubble.y + bubble.radius - mouseY;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) { // Repel if mouse is within 100px
                        const force = mouseRepulsion / distance;
                        bubble.vx += dx * force * 0.1;
                        bubble.vy += dy * force * 0.1;
                    }
                }
            });
        });

        function animateBubbles() {
            const containerRect = heroBubblesContainer.getBoundingClientRect(); // Get latest size
            const containerX = 0;
            const containerY = 0;
            const containerWidth = containerRect.width;
            const containerHeight = containerRect.height;

            bubbleData.forEach(bubble => {
                if (!bubble.isDragging) {
                    // Apply friction
                    bubble.vx *= friction;
                    bubble.vy *= friction;

                    // Ensure minimum speed for autonomous movement
                    const minAutoSpeed = 0.1;
                    if (Math.abs(bubble.vx) < minAutoSpeed) bubble.vx = (Math.random() - 0.5) * 0.5;
                    if (Math.abs(bubble.vy) < minAutoSpeed) bubble.vy = (Math.random() - 0.5) * 0.5;

                    // Limit speed
                    bubble.vx = Math.max(-maxSpeed, Math.min(bubble.vx, maxSpeed));
                    bubble.vy = Math.max(-maxSpeed, Math.min(bubble.vy, maxSpeed));

                    // Update position
                    bubble.x += bubble.vx;
                    bubble.y += bubble.vy;

                    // Wall collision (bounce)
                    if (bubble.x < containerX) {
                        bubble.vx = Math.abs(bubble.vx);
                        bubble.x = containerX;
                    } else if (bubble.x + bubble.size > containerX + containerWidth) {
                        bubble.vx = -Math.abs(bubble.vx);
                        bubble.x = containerX + containerWidth - bubble.size;
                    }
                    if (bubble.y < containerY) {
                        bubble.vy = Math.abs(bubble.vy);
                        bubble.y = containerY;
                    } else if (bubble.y + bubble.size > containerY + containerHeight) {
                        bubble.vy = -Math.abs(bubble.vy);
                        bubble.y = containerY + containerHeight - bubble.size;
                    }
                }

                // Bubble-to-bubble collision (repulsion)
                bubbleData.forEach(otherBubble => {
                    if (bubble === otherBubble) return;

                    const dx = (bubble.x + bubble.radius) - (otherBubble.x + otherBubble.radius);
                    const dy = (bubble.y + bubble.radius) - (otherBubble.y + otherBubble.radius);
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const minDistance = bubble.radius + otherBubble.radius;

                    if (distance < minDistance) {
                        const angle = Math.atan2(dy, dx);
                        const overlap = minDistance - distance;
                        const adjustX = Math.cos(angle) * overlap * 0.5;
                        const adjustY = Math.sin(angle) * overlap * 0.5;

                        // Move bubbles apart to prevent sticking
                        bubble.x += adjustX;
                        bubble.y += adjustY;
                        otherBubble.x -= adjustX;
                        otherBubble.y -= adjustY;

                        // Apply repulsion force
                        const forceFactor = repulsionForce * (overlap / minDistance); // Stronger repulsion for more overlap
                        bubble.vx += (dx / distance) * forceFactor;
                        bubble.vy += (dy / distance) * forceFactor;
                        otherBubble.vx -= (dx / distance) * forceFactor;
                        otherBubble.vy -= (dy / distance) * forceFactor;
                    }
                });

                // Apply updated position to DOM
                bubble.element.style.left = bubble.x + 'px';
                bubble.element.style.top = bubble.y + 'px';
            });
            requestAnimationFrame(animateBubbles);
        }
        animateBubbles(); // Start the animation loop
    }


    // 8. CONTACT FORM SUBMISSION
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            data.source = 'İletişim Sayfası Formu';

            fetch('send-mail.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams(data)
            })
                .then(response => response.json())
                .then(result => {
                    if (result.status === 'success') {
                        // GA4 Event: contact_submit
                        if (typeof gtag === 'function') {
                            gtag('event', 'contact_submit', {
                                'event_category': 'form',
                                'event_label': 'contact_page'
                            });
                        }

                        alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
                        contactForm.reset();
                    } else {
                        alert('Hata: ' + result.message);
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Mesaj gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.');
                })
                .finally(() => {
                    // Restore button state
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                });
        });
    }

    // 9. ANALYTICS EVENTS (WhatsApp Click & Scroll 50%)
    // WhatsApp Click Tracking
    document.addEventListener('click', function (e) {
        const link = e.target.closest('a');
        if (link) {
            const href = link.getAttribute('href');
            if (href && (href.includes('wa.me') || href.includes('whatsapp.com'))) {
                if (typeof gtag === 'function') {
                    gtag('event', 'whatsapp_click', {
                        'event_category': 'contact',
                        'event_label': 'whatsapp_button',
                        'link_url': href
                    });
                }
            }
        }
    });

    // Scroll 50% Tracking
    let scroll50Triggered = false;
    window.addEventListener('scroll', function () {
        if (!scroll50Triggered) {
            const scrollPercentage = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
            if (scrollPercentage >= 50) {
                if (typeof gtag === 'function') {
                    gtag('event', 'scroll_50', {
                        'event_category': 'engagement',
                        'event_label': 'scroll_depth'
                    });
                }
                scroll50Triggered = true;
            }
        }
    });

    // 10. MOBILE MENU TOGGLE
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.querySelector('body');
    const dropdowns = document.querySelectorAll('.dropdown');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            // Toggle Menu
            navLinks.classList.toggle('nav-active');

            // Toggle Body Scroll
            body.classList.toggle('menu-open');

            // Animate Icon
            const icon = mobileMenuToggle.querySelector('i');
            if (navLinks.classList.contains('nav-active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('nav-active') &&
                !navLinks.contains(e.target) &&
                !mobileMenuToggle.contains(e.target)) {

                navLinks.classList.remove('nav-active');
                body.classList.remove('menu-open');

                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Mobile Dropdown Toggle
        dropdowns.forEach(dropdown => {
            const dropBtn = dropdown.querySelector('.dropbtn');
            if (dropBtn) {
                dropBtn.addEventListener('click', (e) => {
                    if (window.innerWidth <= 992) { // Only on mobile
                        e.preventDefault();
                        dropdown.classList.toggle('active');
                    }
                });
            }
        });
    }

});