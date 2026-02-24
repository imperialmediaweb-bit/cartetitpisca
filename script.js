/* ============================================
   Am scris despre tine! – Dynamic Landing Page
   Particle effects, scroll animations, typewriter
   ============================================ */

// =============================================
// CONFIGURARE
// =============================================
const CONFIG = {
    STRIPE_PUBLISHABLE_KEY: 'pk_live_XXXXXXXXXXXXXXXXXXXXXX',
    STRIPE_PRICE_ID: 'price_XXXXXXXXXXXXXXXXXXXXXX',
    BOOK_PRICE: 50,
    SHIPPING_PRICE: 15,
    FORM_ENDPOINT: 'https://formspree.io/f/XXXXXXXXX',
    BANK_HOLDER: 'ANDREEA BUIUC-ȚIPIȘCĂ',
    BANK_IBAN: 'RO00 XXXX 0000 0000 0000 0000',
    BANK_NAME: 'Numele Băncii',
};

// =============================================
// Neon Particle Background
// =============================================
const canvas = document.getElementById('particleCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0;
    let mouseY = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.opacitySpeed = (Math.random() - 0.5) * 0.005;
            const colors = [
                [255, 45, 138],   // pink
                [180, 77, 255],   // purple
                [0, 212, 255],    // blue
                [255, 215, 0],    // gold
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity += this.opacitySpeed;

            if (this.opacity <= 0.05 || this.opacity >= 0.6) {
                this.opacitySpeed *= -1;
            }

            // Mouse interaction - subtle repel
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                const force = (120 - dist) / 120 * 0.3;
                this.x += (dx / dist) * force;
                this.y += (dy / dist) * force;
            }

            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.opacity})`;
            ctx.fill();

            // Glow
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.opacity * 0.15})`;
            ctx.fill();
        }
    }

    // Create particles
    const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Draw connecting lines between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    const opacity = (1 - dist / 150) * 0.08;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(180, 77, 255, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawConnections();
        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
}

// =============================================
// Scroll Progress Bar
// =============================================
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (scrollProgress) {
        scrollProgress.style.width = scrolled + '%';
    }
}

// =============================================
// Navbar scroll effect
// =============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    updateScrollProgress();
});

// =============================================
// Mobile nav toggle
// =============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// =============================================
// Typewriter Effect for Hero Tagline
// =============================================
const taglineEl = document.getElementById('heroTagline');
const taglineText = 'Nu idealizează nimic. Nu promite lecții. Dar s-ar putea să te regăsești în paginile ei.';
let taglineIndex = 0;

function typeWriter() {
    if (!taglineEl) return;
    if (taglineIndex < taglineText.length) {
        taglineEl.textContent += taglineText.charAt(taglineIndex);
        taglineIndex++;
        setTimeout(typeWriter, 35);
    }
}

// Start typewriter after a delay
setTimeout(typeWriter, 800);

// =============================================
// Scroll-Triggered Animations
// =============================================
const animatedElements = document.querySelectorAll('[data-animate]');

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger animation for multiple elements
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animatedElements.forEach((el, index) => {
    // Add staggered delay for grid items
    if (el.closest('.highlights-grid') || el.closest('.stats-grid')) {
        el.dataset.delay = index * 150;
    }
    observer.observe(el);
});

// =============================================
// Counter Animation
// =============================================
const statNumbers = document.querySelectorAll('.stat-number[data-count]');
let countersStarted = false;

function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    statNumbers.forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing: ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * eased);

            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

// Start counters when stats section is visible
const statsSection = document.querySelector('.stats-banner');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.unobserve(statsSection);
        }
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
}

// =============================================
// Payment method toggle
// =============================================
const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
const bankDetails = document.getElementById('bankDetails');

paymentRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (radio.value === 'transfer') {
            bankDetails.style.display = 'block';
            bankDetails.style.animation = 'modalIn 0.3s ease';
        } else {
            bankDetails.style.display = 'none';
        }
    });
});

// =============================================
// Copy to clipboard
// =============================================
document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-copy');
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            navigator.clipboard.writeText(targetEl.textContent.trim()).then(() => {
                const originalText = btn.textContent;
                btn.textContent = '✓';
                btn.style.color = '#4ade80';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.color = '';
                }, 1500);
            });
        }
    });
});

// =============================================
// Form validation
// =============================================
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.error-message').forEach(el => el.remove());

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            const msg = document.createElement('div');
            msg.className = 'error-message';
            msg.textContent = 'Acest câmp este obligatoriu';
            field.parentNode.appendChild(msg);
        }
    });

    const emailField = form.querySelector('#email');
    if (emailField && emailField.value.trim()) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value.trim())) {
            isValid = false;
            emailField.classList.add('error');
            const existingMsg = emailField.parentNode.querySelector('.error-message');
            if (existingMsg) existingMsg.remove();
            const msg = document.createElement('div');
            msg.className = 'error-message';
            msg.textContent = 'Adresa de email nu este validă';
            emailField.parentNode.appendChild(msg);
        }
    }

    // Shake effect on invalid form
    if (!isValid) {
        form.style.animation = 'none';
        form.offsetHeight; // trigger reflow
        form.style.animation = 'shake 0.4s ease';
    }

    return isValid;
}

// =============================================
// Form submission
// =============================================
const orderForm = document.getElementById('orderForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnLoading = document.getElementById('btnLoading');

if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateForm(orderForm)) {
            return;
        }

        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
        const formData = getFormData();

        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';

        try {
            if (paymentMethod === 'stripe') {
                await handleStripePayment(formData);
            } else {
                await handleBankTransfer(formData);
            }
        } catch (error) {
            console.error('Eroare la procesarea comenzii:', error);
            alert('A apărut o eroare. Vă rugăm să încercați din nou sau să ne contactați direct.');
        } finally {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    });
}

function getFormData() {
    return {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        city: document.getElementById('city').value.trim(),
        county: document.getElementById('county').value.trim(),
        postalCode: document.getElementById('postalCode').value.trim(),
        notes: document.getElementById('notes').value.trim(),
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
        bookPrice: CONFIG.BOOK_PRICE,
        shippingPrice: CONFIG.SHIPPING_PRICE,
        totalPrice: CONFIG.BOOK_PRICE + CONFIG.SHIPPING_PRICE,
    };
}

// =============================================
// Stripe Payment
// =============================================
async function handleStripePayment(formData) {
    localStorage.setItem('pendingOrder', JSON.stringify(formData));

    if (CONFIG.STRIPE_PUBLISHABLE_KEY.startsWith('pk_live_') ||
        CONFIG.STRIPE_PUBLISHABLE_KEY.startsWith('pk_test_')) {
        try {
            const stripe = Stripe(CONFIG.STRIPE_PUBLISHABLE_KEY);
            const result = await stripe.redirectToCheckout({
                lineItems: [{ price: CONFIG.STRIPE_PRICE_ID, quantity: 1 }],
                mode: 'payment',
                successUrl: window.location.origin + '/success.html?session_id={CHECKOUT_SESSION_ID}',
                cancelUrl: window.location.origin + '/cancel.html',
                customerEmail: formData.email,
            });
            if (result.error) {
                throw new Error(result.error.message);
            }
        } catch (stripeError) {
            console.error('Stripe error:', stripeError);
            await submitOrderData(formData);
            showSuccessModal('Comanda ta a fost înregistrată! Vei fi contactat/ă pentru finalizarea plății cu cardul.');
        }
    } else {
        await submitOrderData(formData);
        showSuccessModal('Comanda ta a fost înregistrată! Vei fi contactat/ă în curând pentru finalizarea plății.');
    }
}

// =============================================
// Bank Transfer
// =============================================
async function handleBankTransfer(formData) {
    await submitOrderData(formData);
    showSuccessModal(
        `Comanda ta a fost înregistrată!\n\n` +
        `Efectuează transferul de ${formData.totalPrice} RON în contul:\n` +
        `IBAN: ${CONFIG.BANK_IBAN}\n` +
        `Titular: ${CONFIG.BANK_HOLDER}\n\n` +
        `Cartea va fi expediată după confirmarea plății.`
    );
}

// =============================================
// Submit order data via Formspree
// =============================================
async function submitOrderData(formData) {
    if (CONFIG.FORM_ENDPOINT.includes('XXXXXXXXX')) {
        console.log('Comandă salvată local:', formData);
        saveOrderLocally(formData);
        return;
    }

    try {
        const response = await fetch(CONFIG.FORM_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify({
                _subject: `Comandă nouă: Am scris despre tine! – ${formData.name}`,
                'Nume': formData.name,
                'Email': formData.email,
                'Telefon': formData.phone,
                'Adresă': formData.address,
                'Oraș': formData.city,
                'Județ': formData.county,
                'Cod poștal': formData.postalCode,
                'Observații': formData.notes || '-',
                'Metoda plată': formData.paymentMethod === 'stripe' ? 'Card (Stripe)' : 'Transfer bancar',
                'Total': formData.totalPrice + ' RON',
            }),
        });

        if (!response.ok) {
            throw new Error('Formspree error');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        saveOrderLocally(formData);
    }
}

function saveOrderLocally(formData) {
    const orders = JSON.parse(localStorage.getItem('bookOrders') || '[]');
    orders.push({
        ...formData,
        timestamp: new Date().toISOString(),
        id: 'ORD-' + Date.now(),
    });
    localStorage.setItem('bookOrders', JSON.stringify(orders));
}

// =============================================
// Success Modal with confetti
// =============================================
function showSuccessModal(message) {
    const modal = document.getElementById('successModal');
    const messageEl = document.getElementById('successMessage');
    messageEl.textContent = message;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Trigger confetti
    createConfetti();
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
    if (orderForm) orderForm.reset();

    if (bankDetails) bankDetails.style.display = 'none';
    const stripeRadio = document.querySelector('input[name="paymentMethod"][value="stripe"]');
    if (stripeRadio) stripeRadio.checked = true;
}

window.closeModal = closeModal;

const successModal = document.getElementById('successModal');
if (successModal) {
    successModal.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    });
}

// =============================================
// Mini Confetti Effect
// =============================================
function createConfetti() {
    const colors = ['#ff2d8a', '#b44dff', '#00d4ff', '#ffd700', '#4ade80'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 8 + 4}px;
            height: ${Math.random() * 8 + 4}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -10px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            z-index: 3000;
            pointer-events: none;
            opacity: 0.9;
        `;
        document.body.appendChild(confetti);

        const duration = Math.random() * 2000 + 1500;
        const rotation = Math.random() * 720 - 360;
        const xDrift = (Math.random() - 0.5) * 200;

        confetti.animate([
            { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) translateX(${xDrift}px) rotate(${rotation}deg)`, opacity: 0 },
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }).onfinish = () => confetti.remove();
    }
}

// =============================================
// Smooth scroll for anchor links
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
        }
    });
});

// =============================================
// CSS shake animation (injected)
// =============================================
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 50%, 90% { transform: translateX(-6px); }
        30%, 70% { transform: translateX(6px); }
    }
`;
document.head.appendChild(shakeStyle);

// =============================================
// Check for Stripe redirect return
// =============================================
if (window.location.pathname.includes('success.html')) {
    const pendingOrder = localStorage.getItem('pendingOrder');
    if (pendingOrder) {
        const orderData = JSON.parse(pendingOrder);
        saveOrderLocally({ ...orderData, stripeCompleted: true });
        localStorage.removeItem('pendingOrder');
    }
}
