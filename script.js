/* ==========================================
   SIMPLE & GLORIOUS BRIDAL SERVICES
   Main JavaScript File
   ========================================== */

// ==========================================
// GLOBAL VARIABLES
// ==========================================

const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const accordionHeaders = document.querySelectorAll('.accordion-header');

// ==========================================
// STICKY NAVBAR
// ==========================================

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide back to top button
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = mobileMenuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ==========================================
// SMOOTH SCROLLING & ACTIVE NAV LINKS
// ==========================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Check if it's an internal page link (ends with .html) or external link
        if (href.endsWith('.html') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) {
            // Allow normal navigation for page links
            // Just close mobile menu if it's open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
            return; // Let the browser handle the navigation
        }
        
        // Handle anchor links for same-page navigation
        if (href.startsWith('#')) {
            e.preventDefault();
            
            // Close mobile menu
            navMenu.classList.remove('active');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
            
            // Get target section
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                // Calculate offset for fixed navbar
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// Update active nav link based on current page
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        
        // Check if the link matches current page
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Set active link on page load
document.addEventListener('DOMContentLoaded', updateActiveNavLink);

// Optional: Update active nav link on scroll for same-page sections
window.addEventListener('scroll', () => {
    // Only run this for pages with internal sections
    const sections = document.querySelectorAll('section[id]');
    if (sections.length === 0) return;
    
    let current = '';
    const navbarHeight = navbar.offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    // Only update active links for same-page anchor navigation
    if (current) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                link.classList.remove('active');
                if (href === `#${current}`) {
                    link.classList.add('active');
                }
            }
        });
    }
});

// ==========================================
// ACCORDION FUNCTIONALITY
// ==========================================

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const isActive = accordionItem.classList.contains('active');
        
        // Close all accordion items
        document.querySelectorAll('.accordion-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle clicked item
        if (!isActive) {
            accordionItem.classList.add('active');
        }
    });
});

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==========================================
// CONTACT FORM VALIDATION & SUBMISSION
// ==========================================

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {};
        
        // Convert FormData to object, handling multiple checkbox values
        for (let [key, value] of formData.entries()) {
            if (key === 'services') {
                // Handle services as array
                if (!data.services) data.services = [];
                data.services.push(value);
            } else if (data[key]) {
                // Handle other multiple values
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }
        
        // Get form values for validation
        const name = data.name ? data.name.trim() : '';
        const email = data.email ? data.email.trim() : '';
        const phone = data.phone ? data.phone.trim() : '';
        const message = data.message ? data.message.trim() : '';
        
        // Validation
        let errors = [];
        
        // Name validation
        if (name.length < 2) {
            errors.push('Please enter a valid name');
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Please enter a valid email address');
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
        if (!phoneRegex.test(phone)) {
            errors.push('Please enter a valid phone number');
        }
        
        // Message validation
        if (message.length < 10) {
            errors.push('Please enter a message with at least 10 characters');
        }
        
        // Display errors or submit to Firebase
        if (errors.length > 0) {
            showFormMessage('contactForm', errors.join('<br>'), 'error');
        } else {
            // Submit to Firebase
            await submitContactForm(data);
        }
    });
}

// ==========================================
// REAL-TIME FORM VALIDATION (OPTIONAL)
// ==========================================

// Email field validation on blur
const emailInput = document.getElementById('email');
emailInput.addEventListener('blur', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim()) && emailInput.value.trim() !== '') {
        emailInput.style.borderColor = '#dc3545';
    } else {
        emailInput.style.borderColor = '';
    }
});

// Phone field validation on blur
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('blur', () => {
    const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
    if (!phoneRegex.test(phoneInput.value.trim()) && phoneInput.value.trim() !== '') {
        phoneInput.style.borderColor = '#dc3545';
    } else {
        phoneInput.style.borderColor = '';
    }
});

// ==========================================
// SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// ==========================================

// Observe elements for fade-in animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
const animatedElements = document.querySelectorAll('.about-card, .service-card, .why-card, .contact-card');
animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ==========================================
// PREVENT DEFAULT ANCHOR BEHAVIOR
// ==========================================

// Prevent default behavior for all internal anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// LOADING ANIMATION (OPTIONAL)
// ==========================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add subtle entrance animation to hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeIn 1s ease-out';
    }
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Use throttled scroll for better performance
const throttledScroll = throttle(() => {
    // Scroll-based operations here if needed
}, 100);

window.addEventListener('scroll', throttledScroll);

// ==========================================
// BUDGET TABLE RESPONSIVE HANDLING
// ==========================================

// Add responsive behavior for budget table on mobile
function handleTableResponsiveness() {
    const table = document.querySelector('.budget-table');
    const tableWrapper = document.querySelector('.budget-table-wrapper');
    
    if (window.innerWidth < 768 && table) {
        // Add horizontal scroll hint
        if (!tableWrapper.querySelector('.scroll-hint')) {
            const hint = document.createElement('div');
            hint.className = 'scroll-hint';
            hint.textContent = '← Swipe to see more →';
            hint.style.cssText = `
                text-align: center;
                padding: 0.5rem;
                color: var(--text-light);
                font-size: 0.85rem;
                background-color: var(--secondary-color);
                border-radius: 0 0 10px 10px;
            `;
            tableWrapper.appendChild(hint);
        }
    }
}

// Call on load and resize
window.addEventListener('load', handleTableResponsiveness);
window.addEventListener('resize', debounce(handleTableResponsiveness, 250));

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

// Add keyboard navigation support for accordion
accordionHeaders.forEach(header => {
    header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            header.click();
        }
    });
});

// Trap focus in mobile menu when open
navMenu.addEventListener('keydown', (e) => {
    if (!navMenu.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        mobileMenuToggle.focus();
    }
});

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log('%c Simple & Glorious Bridal Services ', 
    'background: linear-gradient(135deg, #d4a574, #e8b4b8); color: white; font-size: 16px; padding: 10px 20px; border-radius: 5px;');
console.log('%c Website by Tech Dream Africa | 2025 ', 
    'background: #2c2c2c; color: #d4a574; font-size: 12px; padding: 5px 10px;');

// ==========================================
// PERFORMANCE MONITORING (DEVELOPMENT)
// ==========================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    });
}

// ==========================================
// SERVICE WORKER REGISTRATION (OPTIONAL - PWA)
// ==========================================

// Uncomment to enable service worker for offline functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('ServiceWorker registration successful');
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}
*/

// ==========================================
// FORM HANDLING WITH FIREBASE
// ==========================================

// Contact Form Functionality
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {};
        
        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            if (data[key]) {
                // Handle multiple values (like checkboxes)
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }
        
        // Basic validation
        if (!data.name || !data.email || !data.phone || !data.message) {
            showFormMessage('contactForm', 'Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('contactForm', 'Please enter a valid email address.', 'error');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\+]?[\d\s\-\(\)]+$/;
        if (!phoneRegex.test(data.phone)) {
            showFormMessage('contactForm', 'Please enter a valid phone number.', 'error');
            return;
        }
        
        // Submit to Firebase
        await submitContactForm(data);
    });
}

// Booking Form Functionality
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        const data = {};
        
        // Convert FormData to object, handling multiple checkbox values
        for (let [key, value] of formData.entries()) {
            if (key === 'services') {
                // Handle services as array
                if (!data.services) data.services = [];
                data.services.push(value);
            } else if (data[key]) {
                // Handle other multiple values
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }
        
        // Validation for booking form
        const requiredFields = ['brideName', 'groomName', 'email', 'phone', 'weddingDate', 'weddingTime', 'guestCount', 'budget'];
        const missingFields = requiredFields.filter(field => !data[field]);
        
        if (missingFields.length > 0) {
            showFormMessage('bookingForm', 'Please fill in all required fields.', 'error');
            return;
        }
        
        // Check if at least one service is selected
        if (!data.services || data.services.length === 0) {
            showFormMessage('bookingForm', 'Please select at least one service.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('bookingForm', 'Please enter a valid email address.', 'error');
            return;
        }
        
        // Phone validation
        const phoneRegex = /^[\+]?[\d\s\-\(\)]+$/;
        if (!phoneRegex.test(data.phone)) {
            showFormMessage('bookingForm', 'Please enter a valid phone number.', 'error');
            return;
        }
        
        // Agreement checkbox validation
        if (!data.agreement) {
            showFormMessage('bookingForm', 'Please agree to the Terms & Conditions and Privacy Policy.', 'error');
            return;
        }
        
        // Submit to Firebase
        await submitBookingForm(data);
    });
}

// Form Message Display Function
function showFormMessage(formType, message, type) {
    const messageElementId = formType === 'bookingForm' ? 'bookingFormMessage' : 'formMessage';
    const formMessage = document.getElementById(messageElementId);
    
    if (formMessage) {
        formMessage.innerHTML = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Hide after delay
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 8000);
        } else if (type === 'error') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// Contact Form Submission with Firebase
async function submitContactForm(data) {
    const submitButton = document.querySelector('.contact-form button[type="submit"]');
    const originalText = submitButton.textContent;
    
    try {
        // Show loading state
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Check if Firebase is available
        if (typeof window.FirebaseService === 'undefined') {
            throw new Error('Firebase service not available. Please check your configuration.');
        }
        
        // Submit to Firebase
        const result = await window.FirebaseService.saveContactForm(data);
        
        if (result.success) {
            // Show success message
            showFormMessage('contactForm', 'Thank you for your message! We will get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
        } else {
            throw new Error(result.error || 'Failed to submit form');
        }
        
    } catch (error) {
        console.error('Contact form submission error:', error);
        showFormMessage('contactForm', 'Sorry, there was an error submitting your message. Please try again or contact us directly.', 'error');
    } finally {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Booking Form Submission with Firebase
async function submitBookingForm(data) {
    const submitButton = document.querySelector('.booking-form button[type="submit"]');
    const originalText = submitButton.textContent;
    
    try {
        // Show loading state
        submitButton.textContent = 'Submitting Request...';
        submitButton.disabled = true;
        
        // Check if Firebase is available
        if (typeof window.FirebaseService === 'undefined') {
            throw new Error('Firebase service not available. Please check your configuration.');
        }
        
        // Submit to Firebase
        const result = await window.FirebaseService.saveBookingForm(data);
        
        if (result.success) {
            // Show success message
            showFormMessage('bookingForm', 'Thank you for your booking request! We will contact you within 24 hours to discuss your requirements and provide a detailed quote.', 'success');
            
            // Reset form
            bookingForm.reset();
            
            // Scroll to top of form
            document.querySelector('.booking-form-section').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        } else {
            throw new Error(result.error || 'Failed to submit booking request');
        }
        
    } catch (error) {
        console.error('Booking form submission error:', error);
        showFormMessage('bookingForm', 'Sorry, there was an error submitting your booking request. Please try again or contact us directly.', 'error');
    } finally {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Fallback function for when Firebase is not available
function handleOfflineSubmission(formType, data) {
    const message = formType === 'booking' 
        ? 'Your booking request has been saved locally. Please contact us directly to ensure we receive your request.'
        : 'Your message has been saved locally. Please contact us directly to ensure we receive your message.';
    
    showFormMessage(formType + 'Form', message, 'error');
    
    // Store in localStorage as fallback
    const submissions = JSON.parse(localStorage.getItem(formType + 'Submissions') || '[]');
    submissions.push({
        ...data,
        timestamp: new Date().toISOString(),
        status: 'offline'
    });
    localStorage.setItem(formType + 'Submissions', JSON.stringify(submissions));
}
