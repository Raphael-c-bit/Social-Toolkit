// DOM elements
const notification = document.getElementById('notification');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const logoutBtn = document.getElementById('logoutBtn');
const faqItems = document.querySelectorAll('.faq-item');
const helpSearch = document.getElementById('helpSearch');
const contactSupportBtn = document.getElementById('contactSupportBtn');

// Show notification
function showNotification(message, type = 'info', duration = 5000) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
    notification.classList.remove('show');
    }, duration);
}

// Toggle FAQ items
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
    item.classList.toggle('active');
    });
});

// Search functionality
helpSearch.addEventListener('keyup', function() {
    const searchTerm = this.value.toLowerCase();
    
    if (searchTerm.length < 2) {
    // Show all FAQ items if search term is too short
    document.querySelectorAll('.faq-item').forEach(item => {
        item.style.display = 'block';
    });
    return;
    }
    
    // Search through questions and answers
    document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question').textContent.toLowerCase();
    const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
    
    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
        item.style.display = 'block';
        item.classList.add('active'); // Expand matching items
    } else {
        item.style.display = 'none';
    }
    });
});

// Mobile menu functionality
mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = navLinks.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    
    // Toggle between hamburger and close icon
    const icon = mobileMenuBtn.querySelector('i');
    if (icon.classList.contains('bi-list')) {
    icon.classList.remove('bi-list');
    icon.classList.add('bi-x');
    } else {
    icon.classList.remove('bi-x');
    icon.classList.add('bi-list');
    }
});

// Close menu when clicking on links
const navItems = navLinks.querySelectorAll('a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.querySelector('i').classList.remove('bi-x');
    mobileMenuBtn.querySelector('i').classList.add('bi-list');
    });
});

// Logout handler
logoutBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to log out?')) {
    showNotification('You have been logged out', 'info');
    // In a real app, this would redirect to login page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
    }
});

// Contact support button
contactSupportBtn.addEventListener('click', function() {
    // Scroll to contact section
    document.querySelector('.contact-section').scrollIntoView({ 
    behavior: 'smooth' 
    });
});

// Initialize help page
function initHelpPage() {
    console.log('Help page initialized');
}

// Initialize the page when it loads
document.addEventListener('DOMContentLoaded', initHelpPage);