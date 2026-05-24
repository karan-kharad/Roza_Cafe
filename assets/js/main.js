// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const navToggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');

function toggleMenu() {
    mobileNav.classList.toggle('active');
    const spans = navToggle.querySelectorAll('span');
    if (mobileNav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

navToggle.addEventListener('click', toggleMenu);

// Menu Filtering with Staggered Reveal
window.filterMenu = function(category) {
    const container = document.getElementById('menu-container');
    const items = container.querySelectorAll('.menu-item');
    const tabs = document.querySelectorAll('.menu-tab');
    
    // Update tabs
    tabs.forEach(tab => tab.classList.remove('active'));
    // Find the clicked tab - this is a bit tricky since we use onclick in HTML
    // Better to pass event or use a different approach, but sticking to existing logic
    if (event && event.target) {
        event.target.classList.add('active');
    }

    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';

    setTimeout(() => {
        items.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 400);
};

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => revealObserver.observe(el));
