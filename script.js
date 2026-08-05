document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. LUXURY PRELOADER
    // ==========================================
    const loader = document.getElementById('loader');
    const percentageEl = document.querySelector('.loader-percentage');
    const loaderLine = document.querySelector('.loader-line');
    
    let percent = 0;
    const intervalTime = 15; // ms
    
    const countUp = setInterval(() => {
        percent += 1;
        if (percent <= 100) {
            percentageEl.textContent = `${percent}%`;
            loaderLine.style.width = `${percent}%`;
        } else {
            clearInterval(countUp);
            // Complete animation
            setTimeout(() => {
                loader.classList.add('loaded');
                // Trigger hero items reveal
                revealHeroItems();
            }, 400);
        }
    }, intervalTime);

    function revealHeroItems() {
        const heroItems = document.querySelectorAll('.hero-content .reveal-item');
        heroItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('revealed');
            }, index * 200);
        });
    }

    // ==========================================
    // 2. STICKY HEADER NAVIGATION
    // ==========================================
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 3. MOBILE MENU TOGGLE
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !isExpanded);
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================
    // 4. MOUSE GLOW AURA (DESKTOP)
    // ==========================================
    const mouseGlow = document.getElementById('mouse-glow');
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    
    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    // Inertia simulation for smooth mouse trail
    function updateCursor() {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        currentX += dx * 0.1;
        currentY += dy * 0.1;
        
        mouseGlow.style.left = `${currentX}px`;
        mouseGlow.style.top = `${currentY}px`;
        
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // ==========================================
    // 5. REVEAL ON SCROLL & STATS COUNTER
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Handle delay parameter if present
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                
                // If it contains counters, start counter animation
                const counterNumbers = entry.target.querySelectorAll('.counter-number');
                if (counterNumbers.length > 0) {
                    counterNumbers.forEach(num => animateCounter(num));
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-target'));
        const decimals = parseInt(el.getAttribute('data-decimals')) || 0;
        const duration = 2000; // ms
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const value = easeProgress * target;
            
            if (decimals > 0) {
                el.textContent = value.toFixed(decimals) + '★';
            } else {
                el.textContent = Math.floor(value).toLocaleString() + '+';
            }
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (decimals > 0) {
                    el.textContent = target.toFixed(decimals) + '★';
                } else {
                    el.textContent = target.toLocaleString() + '+';
                }
            }
        }
        
        requestAnimationFrame(update);
    }

    // ==========================================
    // 6. IMAGE PARALLAX EFFECT
    // ==========================================
    const parallaxImages = document.querySelectorAll('.image-parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxImages.forEach(wrapper => {
            const speed = parseFloat(wrapper.getAttribute('data-speed')) || 1;
            const img = wrapper.querySelector('img');
            // Basic depth effect by shifting Y slightly
            const yOffset = (scrolled - wrapper.offsetTop) * (speed - 1) * 0.15;
            if (img) {
                img.style.transform = `translateY(${yOffset}px) scale(1.05)`;
            }
        });
    });

    // ==========================================
    // 7. RESERVATION DRAWER MANAGEMENT
    // ==========================================
    const bookingDrawer = document.getElementById('booking-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const drawerClose = document.getElementById('drawer-close');
    const reserveTriggers = document.querySelectorAll('.btn-reserve-trigger');
    const reservationForm = document.getElementById('reservation-form');
    const successMsg = document.getElementById('reservation-success');

    // Set minimum date to today
    const dateInput = document.getElementById('res-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    function openDrawer() {
        bookingDrawer.classList.add('active');
        bookingDrawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock main scroll
        // Update ARIA on trigger
        reserveTriggers.forEach(t => t.setAttribute('aria-expanded', 'true'));
    }

    function closeDrawer() {
        bookingDrawer.classList.remove('active');
        bookingDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock main scroll
        reserveTriggers.forEach(t => t.setAttribute('aria-expanded', 'false'));
        // Reset form state after transition
        setTimeout(() => {
            reservationForm.reset();
            reservationForm.style.display = 'block';
            successMsg.style.display = 'none';
        }, 500);
    }

    reserveTriggers.forEach(trigger => {
        trigger.addEventListener('click', openDrawer);
    });

    drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);

    // Form Submission
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating premium loading/sending state
        const submitBtn = reservationForm.querySelector('.btn-submit-res');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span><i class="fa-solid fa-spinner fa-spin"></i> Gönderiliyor...</span>`;
        submitBtn.disabled = true;

        setTimeout(() => {
            // Hide form, show success
            reservationForm.style.display = 'none';
            successMsg.style.display = 'block';
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    });
});
