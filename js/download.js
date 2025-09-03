// DOM elements
const notification = document.getElementById('notification');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const logoutBtn = document.getElementById('logoutBtn');
const downloadsGrid = document.getElementById('downloadsGrid');
const downloadsList = document.getElementById('downloadsList');
const platformFilter = document.getElementById('platformFilter');
const timeFilter = document.getElementById('timeFilter');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Sample download data structure
const downloadHistory = JSON.parse(localStorage.getItem('downloadHistory')) || [
    {
    id: '1',
    name: 'How to Create Engaging Content',
    platform: 'youtube',
    type: 'video',
    size: '145 MB',
    date: '2023-10-15T14:30:00Z',
    url: '#',
    thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
    id: '2',
    name: 'Summer Vacation Vlog',
    platform: 'youtube',
    type: 'video',
    size: '278 MB',
    date: '2023-10-12T09:15:00Z',
    url: '#',
    thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
    id: '3',
    name: 'Cooking Tutorial',
    platform: 'instagram',
    type: 'video',
    size: '89 MB',
    date: '2023-10-10T16:45:00Z',
    url: '#',
    thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
    id: '4',
    name: 'Funny Cats Compilation',
    platform: 'tiktok',
    type: 'video',
    size: '52 MB',
    date: '2023-10-05T11:20:00Z',
    url: '#',
    thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
    id: '5',
    name: 'Tech News Update',
    platform: 'twitter',
    type: 'video',
    size: '36 MB',
    date: '2023-10-01T13:10:00Z',
    url: '#',
    thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    }
];

// Platform icons mapping
const platformIcons = {
    youtube: 'bi-youtube',
    tiktok: 'bi-tiktok',
    instagram: 'bi-instagram',
    twitter: 'bi-twitter'
};

// Platform names mapping
const platformNames = {
    youtube: 'YouTube',
    tiktok: 'TikTok',
    instagram: 'Instagram',
    twitter: 'Twitter'
};

// File type icons mapping
const fileTypeIcons = {
    video: 'bi-play-circle',
    image: 'bi-image',
    audio: 'bi-music-note-beamed',
    document: 'bi-file-text'
};

// Show notification
function showNotification(message, type = 'info', duration = 5000) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
    notification.classList.remove('show');
    }, duration);
}

// Format date relative to now
function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) {
    return 'Just now';
    }
    
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
    return `${diffInMinutes} min ago`;
    }
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
    return `${diffInHours} hr ago`;
    }
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    }
    
    return date.toLocaleDateString();
}

// Format date for detailed view
function formatDetailedDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Render download cards
function renderDownloadCards(downloads) {
    if (downloads.length === 0) {
    downloadsGrid.innerHTML = `
        <div class="empty-state">
        <i class="bi bi-download"></i>
        <p>No downloads found</p>
        <p>Your downloaded content will appear here</p>
        </div>
    `;
    return;
    }
    
    downloadsGrid.innerHTML = downloads.slice(0, 4).map(download => `
    <div class="download-card">
        <div class="download-header">
        <div class="download-icon">
            <i class="bi ${platformIcons[download.platform]}"></i>
        </div>
        <div class="download-info">
            <h3 class="download-title" title="${download.name}">${download.name}</h3>
            <div class="download-meta">
            <span class="download-size"><i class="bi bi-database"></i> ${download.size}</span>
            <span class="download-date"><i class="bi bi-clock"></i> ${formatRelativeTime(download.date)}</span>
            </div>
        </div>
        </div>
        <div class="download-actions">
        <button class="btn btn-icon" onclick="downloadAgain('${download.id}')" title="Download again">
            <i class="bi bi-download"></i>
        </button>
        <button class="btn btn-icon" onclick="shareDownload('${download.id}')" title="Share">
            <i class="bi bi-share"></i>
        </button>
        <button class="btn btn-icon" onclick="deleteDownload('${download.id}')" title="Delete">
            <i class="bi bi-trash"></i>
        </button>
        </div>
    </div>
    `).join('');
}

// Render download list
function renderDownloadList(downloads) {
    if (downloads.length === 0) {
    downloadsList.innerHTML = `
        <div class="empty-state">
        <i class="bi bi-inbox"></i>
        <p>No download history</p>
        <p>Your download history will appear here</p>
        </div>
    `;
    return;
    }
    
    downloadsList.innerHTML = downloads.map(download => `
    <div class="download-item">
        <div class="download-item-info">
        <div class="download-item-icon">
            <i class="bi ${fileTypeIcons[download.type] || 'bi-file-earmark'}"></i>
        </div>
        <div>
            <div class="download-item-name">${download.name}</div>
            <div class="download-item-platform">${platformNames[download.platform]}</div>
        </div>
        </div>
        <div class="download-item-size">${download.size}</div>
        <div class="download-item-date">${formatDetailedDate(download.date)}</div>
        <div class="download-item-actions">
        <button class="btn btn-icon" onclick="downloadAgain('${download.id}')" title="Download again">
            <i class="bi bi-download"></i>
        </button>
        <button class="btn btn-icon" onclick="deleteDownload('${download.id}')" title="Delete">
            <i class="bi bi-trash"></i>
        </button>
        </div>
    </div>
    `).join('');
}

// Filter downloads based on selected filters
function filterDownloads() {
    const platform = platformFilter.value;
    const timeRange = timeFilter.value;
    const now = new Date();
    
    let filteredDownloads = [...downloadHistory];
    
    // Filter by platform
    if (platform !== 'all') {
    filteredDownloads = filteredDownloads.filter(download => download.platform === platform);
    }
    
    // Filter by time
    if (timeRange !== 'all') {
    const startDate = new Date();
    
    if (timeRange === 'today') {
        startDate.setHours(0, 0, 0, 0);
    } else if (timeRange === 'week') {
        startDate.setDate(now.getDate() - 7);
    } else if (timeRange === 'month') {
        startDate.setMonth(now.getMonth() - 1);
    }
    
    filteredDownloads = filteredDownloads.filter(download => {
        const downloadDate = new Date(download.date);
        return downloadDate >= startDate;
    });
    }
    
    // Sort by date (newest first)
    filteredDownloads.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    renderDownloadCards(filteredDownloads);
    renderDownloadList(filteredDownloads);
}

// Download again function
function downloadAgain(id) {
    const download = downloadHistory.find(d => d.id === id);
    if (download) {
    showNotification(`Downloading "${download.name}" again`, 'info');
    
    // In a real app, this would trigger the actual download
    setTimeout(() => {
        showNotification(`"${download.name}" downloaded successfully`, 'success');
        
        // Add to download history with current timestamp
        addToDownloadHistory({
        ...download,
        id: Date.now().toString(),
        date: new Date().toISOString()
        });
    }, 2000);
    }
}

// Share download function
function shareDownload(id) {
    const download = downloadHistory.find(d => d.id === id);
    if (download) {
    showNotification(`Sharing options for "${download.name}"`, 'info');
    // In a real app, this would open a share dialog
    }
}

// Delete download function
function deleteDownload(id) {
    if (confirm('Are you sure you want to remove this download from your history?')) {
    const index = downloadHistory.findIndex(d => d.id === id);
    if (index !== -1) {
        const deletedItem = downloadHistory.splice(index, 1)[0];
        localStorage.setItem('downloadHistory', JSON.stringify(downloadHistory));
        showNotification(`"${deletedItem.name}" removed from history`, 'success');
        filterDownloads();
    }
    }
}

// Add to download history
function addToDownloadHistory(download) {
    downloadHistory.unshift(download);
    localStorage.setItem('downloadHistory', JSON.stringify(downloadHistory));
    filterDownloads();
}

// Clear history function
function clearHistory() {
    if (confirm('Are you sure you want to clear your entire download history? This action cannot be undone.')) {
    downloadHistory.length = 0;
    localStorage.setItem('downloadHistory', JSON.stringify(downloadHistory));
    showNotification('Download history cleared', 'success');
    filterDownloads();
    }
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

// Initialize downloads page
function initDownloadsPage() {
    // Set up filter event listeners
    platformFilter.addEventListener('change', filterDownloads);
    timeFilter.addEventListener('change', filterDownloads);
    clearHistoryBtn.addEventListener('click', clearHistory);
    
    // Load and display downloads
    filterDownloads();
    
    console.log('Downloads page initialized');
}

// Initialize the page when it loads
document.addEventListener('DOMContentLoaded', initDownloadsPage);