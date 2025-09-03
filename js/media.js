// DOM elements
const notification = document.getElementById('notification');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const logoutBtn = document.getElementById('logoutBtn');
const uploadMediaBtn = document.getElementById('uploadMediaBtn');
const uploadModal = document.getElementById('uploadModal');
const closeUploadModal = document.getElementById('closeUploadModal');
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectedFiles = document.getElementById('selectedFiles');
const uploadForm = document.getElementById('uploadForm');
const uploadBtn = document.getElementById('uploadBtn');
const mediaGrid = document.getElementById('mediaGrid');
const gridViewBtn = document.getElementById('gridViewBtn');
const listViewBtn = document.getElementById('listViewBtn');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');

// Sample media data structure
const mediaLibrary = JSON.parse(localStorage.getItem('mediaLibrary')) || [
    {
    id: '1',
    name: 'Beach Sunset',
    type: 'image',
    category: 'images',
    size: '4.2 MB',
    date: '2023-10-18T14:30:00Z',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    tags: ['nature', 'sunset', 'beach']
    },
    {
    id: '2',
    name: 'Product Demo Video',
    type: 'video',
    category: 'videos',
    size: '145 MB',
    date: '2023-10-15T11:20:00Z',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    tags: ['product', 'demo', 'tutorial']
    },
    {
    id: '3',
    name: 'Marketing Presentation',
    type: 'document',
    category: 'documents',
    size: '8.7 MB',
    date: '2023-10-12T09:15:00Z',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    tags: ['marketing', 'presentation', 'business']
    },
    {
    id: '4',
    name: 'Mountain Landscape',
    type: 'image',
    category: 'images',
    size: '5.8 MB',
    date: '2023-10-10T16:45:00Z',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    tags: ['nature', 'mountains', 'landscape']
    },
    {
    id: '5',
    name: 'Podcast Interview',
    type: 'audio',
    category: 'audio',
    size: '36 MB',
    date: '2023-10-08T13:10:00Z',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    tags: ['podcast', 'interview', 'audio']
    },
    {
    id: '6',
    name: 'Tutorial Screencast',
    type: 'video',
    category: 'videos',
    size: '278 MB',
    date: '2023-10-05T08:30:00Z',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    tags: ['tutorial', 'screencast', 'education']
    }
];

// File type icons mapping
const fileTypeIcons = {
    video: 'bi-play-circle',
    image: 'bi-image',
    audio: 'bi-music-note-beamed',
    document: 'bi-file-text'
};

// File type badges mapping
const fileTypeBadges = {
    video: 'Video',
    image: 'Image',
    audio: 'Audio',
    document: 'Doc'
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

// Render media items
function renderMediaItems(media, view = 'grid') {
    if (media.length === 0) {
    mediaGrid.innerHTML = `
        <div class="empty-state">
        <i class="bi bi-folder-x"></i>
        <p>No media files found</p>
        <p>Upload your first file to get started</p>
        <button class="btn primary" id="uploadEmptyBtn">
            <i class="bi bi-cloud-arrow-up"></i> Upload Media
        </button>
        </div>
    `;
    
    document.getElementById('uploadEmptyBtn').addEventListener('click', () => {
        showModal(uploadModal);
    });
    
    return;
    }
    
    mediaGrid.className = `media-grid ${view === 'list' ? 'list-view' : ''}`;
    
    mediaGrid.innerHTML = media.map(item => `
    <div class="media-item ${view === 'list' ? 'list-view' : ''}">
        <div class="media-thumbnail">
        <img src="${item.thumbnail}" alt="${item.name}">
        <div class="media-badge">${fileTypeBadges[item.type]}</div>
        </div>
        <div class="media-content">
        <h3 class="media-title">${item.name}</h3>
        <div class="media-meta">
            <span>${item.size}</span>
            <span>${formatRelativeTime(item.date)}</span>
        </div>
        <div class="media-actions">
            <button class="btn btn-icon" onclick="downloadMedia('${item.id}')" title="Download">
            <i class="bi bi-download"></i>
            </button>
            <button class="btn btn-icon" onclick="shareMedia('${item.id}')" title="Share">
            <i class="bi bi-share"></i>
            </button>
            <button class="btn btn-icon" onclick="deleteMedia('${item.id}')" title="Delete">
            <i class="bi bi-trash"></i>
            </button>
        </div>
        </div>
    </div>
    `).join('');
}

// Filter media based on selected filters
function filterMedia() {
    const category = categoryFilter.value;
    const sortBy = sortFilter.value;
    
    let filteredMedia = [...mediaLibrary];
    
    // Filter by category
    if (category !== 'all') {
    filteredMedia = filteredMedia.filter(media => media.category === category);
    }
    
    // Sort media
    filteredMedia.sort((a, b) => {
    if (sortBy === 'newest') {
        return new Date(b.date) - new Date(a.date);
    } else if (sortBy === 'oldest') {
        return new Date(a.date) - new Date(b.date);
    } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
    } else if (sortBy === 'size') {
        // Extract numeric size for comparison
        const sizeA = parseFloat(a.size);
        const sizeB = parseFloat(b.size);
        return sizeB - sizeA;
    }
    return 0;
    });
    
    // Get current view
    const currentView = mediaGrid.classList.contains('list-view') ? 'list' : 'grid';
    renderMediaItems(filteredMedia, currentView);
}

// Download media function
function downloadMedia(id) {
    const media = mediaLibrary.find(m => m.id === id);
    if (media) {
    showNotification(`Downloading "${media.name}"`, 'info');
    // In a real app, this would trigger the actual download
    }
}

// Share media function
function shareMedia(id) {
    const media = mediaLibrary.find(m => m.id === id);
    if (media) {
    showNotification(`Sharing options for "${media.name}"`, 'info');
    // In a real app, this would open a share dialog
    }
}

// Delete media function
function deleteMedia(id) {
    if (confirm('Are you sure you want to delete this media file? This action cannot be undone.')) {
    const index = mediaLibrary.findIndex(m => m.id === id);
    if (index !== -1) {
        const deletedItem = mediaLibrary.splice(index, 1)[0];
        localStorage.setItem('mediaLibrary', JSON.stringify(mediaLibrary));
        showNotification(`"${deletedItem.name}" deleted`, 'success');
        filterMedia();
    }
    }
}

// Show modal
function showModal(modal) {
    modal.style.display = 'flex';
}

// Hide modal
function hideModal(modal) {
    modal.style.display = 'none';
    selectedFiles.innerHTML = '';
    uploadForm.reset();
}

// Handle file selection
function handleFileSelect(files) {
    selectedFiles.innerHTML = '';
    
    if (files.length === 0) return;
    
    const fileList = document.createElement('div');
    fileList.style.marginBottom = '20px';
    
    Array.from(files).forEach(file => {
    const fileItem = document.createElement('div');
    fileItem.style.display = 'flex';
    fileItem.style.alignItems = 'center';
    fileItem.style.gap = '10px';
    fileItem.style.padding = '8px';
    fileItem.style.background = 'rgba(148,163,184,.1)';
    fileItem.style.borderRadius = '8px';
    fileItem.style.marginBottom = '8px';
    
    const icon = document.createElement('i');
    icon.className = 'bi bi-file-earmark';
    
    const fileName = document.createElement('span');
    fileName.textContent = file.name;
    fileName.style.fontSize = '14px';
    
    fileItem.appendChild(icon);
    fileItem.appendChild(fileName);
    fileList.appendChild(fileItem);
    });
    
    selectedFiles.appendChild(fileList);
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

// Initialize media page
function initMediaPage() {
    // Set up event listeners
    uploadMediaBtn.addEventListener('click', () => showModal(uploadModal));
    closeUploadModal.addEventListener('click', () => hideModal(uploadModal));
    
    uploadArea.addEventListener('click', () => {
    fileInput.click();
    });
    
    fileInput.addEventListener('change', (e) => {
    handleFileSelect(e.target.files);
    });
    
    uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('highlight');
    });
    
    uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('highlight');
    });
    
    uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('highlight');
    handleFileSelect(e.dataTransfer.files);
    fileInput.files = e.dataTransfer.files;
    });
    
    uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (fileInput.files.length === 0) {
        showNotification('Please select at least one file to upload', 'error');
        return;
    }
    
    // Show loading state
    uploadBtn.innerHTML = '<div class="spinner"></div>';
    uploadBtn.disabled = true;
    
    // Simulate upload process
    setTimeout(() => {
        // Add new media items to library
        Array.from(fileInput.files).forEach(file => {
        const fileType = file.type.split('/')[0];
        const validTypes = ['video', 'image', 'audio'];
        const category = validTypes.includes(fileType) ? fileType + 's' : 'documents';
        
        const newMedia = {
            id: Date.now().toString(),
            name: file.name,
            type: validTypes.includes(fileType) ? fileType : 'document',
            category: category,
            size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
            date: new Date().toISOString(),
            url: '#',
            thumbnail: getPlaceholderThumbnail(category),
            tags: []
        };
        
        mediaLibrary.unshift(newMedia);
        });
        
        // Save to localStorage
        localStorage.setItem('mediaLibrary', JSON.stringify(mediaLibrary));
        
        // Reset form and close modal
        uploadBtn.innerHTML = '<i class="bi bi-cloud-arrow-up"></i> Upload Files';
        uploadBtn.disabled = false;
        hideModal(uploadModal);
        
        showNotification('Files uploaded successfully', 'success');
        filterMedia();
    }, 2000);
    });
    
    // View toggle
    gridViewBtn.addEventListener('click', () => {
    gridViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    mediaGrid.classList.remove('list-view');
    filterMedia();
    });
    
    listViewBtn.addEventListener('click', () => {
    listViewBtn.classList.add('active');
    gridViewBtn.classList.remove('active');
    mediaGrid.classList.add('list-view');
    filterMedia();
    });
    
    // Filter events
    categoryFilter.addEventListener('change', filterMedia);
    sortFilter.addEventListener('change', filterMedia);
    
    // Load and display media
    filterMedia();
    
    console.log('Media page initialized');
}

// Get placeholder thumbnail based on category
function getPlaceholderThumbnail(category) {
    const thumbnails = {
    videos: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    images: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    documents: 'https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
    audio: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
    };
    
    return thumbnails[category] || thumbnails.documents;
}

// Initialize the page when it loads
document.addEventListener('DOMContentLoaded', initMediaPage);