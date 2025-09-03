// API endpoints (mock for demonstration)
const API_ENDPOINTS = {
    VIDEO_DOWNLOAD: '/api/video/download',
    TWEET_CAPTURE: '/api/tweet/capture',
    FILE_CONVERT: '/api/file/convert',
    USER_STATS: '/api/user/stats',
    ACTIVITY: '/api/user/activity'
};

// DOM elements
const notification = document.getElementById('notification');
const videoDownloadModal = document.getElementById('videoDownloadModal');
const tweetCaptureModal = document.getElementById('tweetCaptureModal');
const closeVideoModal = document.getElementById('closeVideoModal');
const closeTweetModal = document.getElementById('closeTweetModal');
const videoDownloadForm = document.getElementById('videoDownloadForm');
const tweetCaptureForm = document.getElementById('tweetCaptureForm');
const videoDownloadBtn = document.getElementById('videoDownloadBtn');
const tweetCaptureBtn = document.getElementById('tweetCaptureBtn');
const fileConvertBtn = document.getElementById('fileConvertBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const logoutBtn = document.getElementById('logoutBtn');

// Show notification
function showNotification(message, type = 'info', duration = 5000) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
    notification.classList.remove('show');
    }, duration);
}

// Show modal
function showModal(modal) {
    modal.style.display = 'flex';
}

// Hide modal
function hideModal(modal) {
    modal.style.display = 'none';
}

// Mock API call function
async function mockApiCall(endpoint, data, delay = 2000) {
    showNotification('Processing your request...', 'info');
    
    // Show loading state on appropriate button
    let button;
    if (endpoint === API_ENDPOINTS.VIDEO_DOWNLOAD) {
    button = document.getElementById('downloadVideoBtn');
    } else if (endpoint === API_ENDPOINTS.TWEET_CAPTURE) {
    button = document.getElementById('captureTweetBtn');
    }
    
    if (button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="spinner"></div>';
    button.disabled = true;
    
    // Simulate API call delay
    return new Promise((resolve) => {
        setTimeout(() => {
        // Reset button
        button.innerHTML = originalText;
        button.disabled = false;
        
        // Simulate successful response
        resolve({
            success: true,
            message: 'Operation completed successfully',
            data: {
            id: Math.random().toString(36).substr(2, 9),
            downloadUrl: '#',
            filename: 'download.' + (endpoint === API_ENDPOINTS.VIDEO_DOWNLOAD ? 'mp4' : 
                        (endpoint === API_ENDPOINTS.TWEET_CAPTURE ? (data.format || 'png') : 'zip'))
            }
        });
        }, delay);
    });
    }
}

// Video download handler
async function handleVideoDownload(e) {
    e.preventDefault();
    
    const url = document.getElementById('videoUrl').value;
    const platform = document.getElementById('videoPlatform').value;
    const quality = document.getElementById('videoQuality').value;
    
    if (!url || !platform) {
    showNotification('Please fill in all required fields', 'error');
    return;
    }
    
    const response = await mockApiCall(API_ENDPOINTS.VIDEO_DOWNLOAD, {
    url,
    platform,
    quality
    });
    
    if (response.success) {
    showNotification('Video downloaded successfully!', 'success');
    hideModal(videoDownloadModal);
    // In a real app, you would trigger the download here
    // window.location.href = response.data.downloadUrl;
    
    // Add to activity list
    addActivityItem('Downloaded video', `${platform} video - ${quality} quality`, 'just now');
    }
}

// Tweet capture handler
async function handleTweetCapture(e) {
    e.preventDefault();
    
    const url = document.getElementById('tweetUrl').value;
    const format = document.getElementById('tweetFormat').value;
    
    if (!url) {
    showNotification('Please enter a tweet URL', 'error');
    return;
    }
    
    const response = await mockApiCall(API_ENDPOINTS.TWEET_CAPTURE, {
    url,
    format
    });
    
    if (response.success) {
    showNotification('Tweet captured successfully!', 'success');
    hideModal(tweetCaptureModal);
    // In a real app, you would trigger the download here
    
    // Add to activity list
    addActivityItem('Captured tweet', `Tweet saved as ${format.toUpperCase()}`, 'just now');
    }
}

// File convert handler
function handleFileConvert() {
    showNotification('Please select a file to convert', 'info');
    // In a real app, this would open a file dialog and processing modal
}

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

// Event listeners
videoDownloadBtn.addEventListener('click', () => showModal(videoDownloadModal));
tweetCaptureBtn.addEventListener('click', () => showModal(tweetCaptureModal));
fileConvertBtn.addEventListener('click', handleFileConvert);

closeVideoModal.addEventListener('click', () => hideModal(videoDownloadModal));
closeTweetModal.addEventListener('click', () => hideModal(tweetCaptureModal));

videoDownloadForm.addEventListener('submit', handleVideoDownload);
tweetCaptureForm.addEventListener('submit', handleTweetCapture);

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === videoDownloadModal) hideModal(videoDownloadModal);
    if (e.target === tweetCaptureModal) hideModal(tweetCaptureModal);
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

// Initialize dashboard with mock data
function initDashboard() {
    // In a real app, you would fetch this from your API
    console.log('Dashboard initialized');
    
    // Simulate loading user stats
    setTimeout(() => {
    showNotification('Dashboard loaded successfully', 'success', 3000);
    }, 1000);
}

// Initialize the dashboard when page loads
document.addEventListener('DOMContentLoaded', initDashboard);