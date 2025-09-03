// Notification System
function showNotification(message, type = 'info', duration = 5000) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
    notification.classList.remove('show');
    }, duration);
}

// Settings Navigation
const settingsLinks = document.querySelectorAll('.settings-link');
const settingsSections = document.querySelectorAll('.settings-section');

settingsLinks.forEach(link => {
    link.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Remove active class from all links
    settingsLinks.forEach(l => l.classList.remove('active'));
    
    // Add active class to clicked link
    this.classList.add('active');
    
    // Hide all sections
    settingsSections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Show the target section
    const targetId = this.getAttribute('href').substring(1);
    document.getElementById(targetId).style.display = 'block';
    });
});

// Form Submissions
const forms = document.querySelectorAll('.settings-section');

forms.forEach(form => {
    const button = form.querySelector('.btn.primary');
    if (button) {
    button.addEventListener('click', function() {
        showNotification('Settings saved successfully', 'success');
    });
    }
});

// API Key Actions
const copyKeyBtn = document.querySelector('.api-key-action[title="Copy to clipboard"]');
if (copyKeyBtn) {
    copyKeyBtn.addEventListener('click', function() {
    const apiKey = document.querySelector('.api-key-value').textContent;
    navigator.clipboard.writeText(apiKey).then(() => {
        showNotification('API key copied to clipboard', 'success');
    });
    });
}

// Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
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
}

// Close menu when clicking on links
const navItems = document.querySelectorAll('.nav a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.querySelector('i').classList.remove('bi-x');
        mobileMenuBtn.querySelector('i').classList.add('bi-list');
    }
    });
});

// Logout handler
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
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
}

// Initialize settings page
document.addEventListener('DOMContentLoaded', function() {
    // Show the first section by default
    document.querySelector('.settings-section').style.display = 'block';
    
    // Initialize range input
    const apiUsage = document.getElementById('apiUsage');
    if (apiUsage) {
    apiUsage.addEventListener('input', function() {
        const hint = document.querySelector('#api + .form-hint');
        if (hint) {
        hint.textContent = `${this.value}% of your monthly API limit used (${this.value * 20}/2000 requests)`;
        }
    });
    }
});