// Go Youn-jung Fan Page JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the website
    initNavbar();
    setupEventListeners();
    setupTabSystem();
    setupScrollAnimations();
    initGallery();
});

// Initialize Navigation
function initNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Explore Button - Fixed this part
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            const dramaSection = document.getElementById('drama');
            if (dramaSection) {
                dramaSection.scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }
        });
    }
    
    // Gallery Button - Fixed this part
    const galleryBtn = document.getElementById('galleryBtn');
    if (galleryBtn) {
        galleryBtn.addEventListener('click', function() {
            const gallerySection = document.getElementById('gallery');
            if (gallerySection) {
                gallerySection.scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }
        });
    }
    
    // Load More Photos Button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Create new gallery items
            const galleryGrid = document.querySelector('.gallery-grid');
            if (galleryGrid) {
                const newItems = [
                    { caption: "Drama Behind the Scenes" },
                    { caption: "Fan Meeting Event" },
                    { caption: "Magazine Cover Shoot" },
                    { caption: "Award Ceremony" }
                ];
                
                newItems.forEach(item => {
                    const newItem = document.createElement('div');
                    newItem.className = 'gallery-item';
                    newItem.innerHTML = `
                        <div class="gallery-image">
                            <i class="fas fa-camera"></i>
                            <p>${item.caption}</p>
                        </div>
                        <div class="gallery-caption">${item.caption}</div>
                    `;
                    galleryGrid.appendChild(newItem);
                });
                
                // Disable button after loading
                loadMoreBtn.disabled = true;
                loadMoreBtn.textContent = 'All Photos Loaded';
                loadMoreBtn.style.opacity = '0.6';
            }
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                alert(`Thank you for subscribing with ${emailInput.value}! You'll receive updates about Go Youn-jung.`);
                this.reset();
            }
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#home') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Setup Tab System for Drama Section
function setupTabSystem() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to current button and content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.about, .gallery, .drama, .awards, .news');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Initialize Gallery
function initGallery() {
    // Add click functionality to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const caption = this.querySelector('.gallery-caption').textContent;
            alert(`Viewing: ${caption}\n\nIn a real implementation, this would open a lightbox with the full-size image.`);
        });
    });
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to drama cards
    const dramaCards = document.querySelectorAll('.drama-card');
    
    dramaCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Add a simple loading animation
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.opacity = '0';
            hero.style.transition = 'opacity 1s ease-in-out';
            setTimeout(() => {
                hero.style.opacity = '1';
            }, 300);
        }
        
        // Simulate loading of images
        const placeholders = document.querySelectorAll('.image-placeholder, .gallery-image, .drama-poster');
        placeholders.forEach(placeholder => {
            placeholder.style.opacity = '0';
            placeholder.style.transition = 'opacity 0.5s ease-in-out';
            setTimeout(() => {
                placeholder.style.opacity = '1';
            }, 500);
        });
    });
    
    // Current year for footer
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
    
    // Add animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Bonus: Add a simple theme toggle (optional)
function initThemeToggle() {
    // This would be implemented if you want dark/light mode
    console.log('Theme toggle ready to be implemented');
}

// Initialize theme toggle (optional)
initThemeToggle();