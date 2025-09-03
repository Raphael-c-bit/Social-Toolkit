// DOM elements
const notification = document.getElementById('notification');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const logoutBtn = document.getElementById('logoutBtn');
const refreshDataBtn = document.getElementById('refreshDataBtn');
const dateRangeFilter = document.getElementById('dateRangeFilter');
const exportDataBtn = document.getElementById('exportDataBtn');
const viewAllActivityBtn = document.getElementById('viewAllActivityBtn');

// Chart instances
let downloadsChart = null;
let platformsChart = null;

// Sample analytics data
const analyticsData = {
    downloadsOverTime: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [12, 19, 15, 22, 18, 14, 9]
    },
    platformDistribution: {
    labels: ['YouTube', 'TikTok', 'Instagram', 'Twitter', 'Other'],
    data: [45, 25, 15, 10, 5],
    colors: [
        'rgba(255, 0, 0, 0.7)',
        'rgba(0, 0, 0, 0.7)',
        'rgba(225, 48, 108, 0.7)',
        'rgba(29, 161, 242, 0.7)',
        'rgba(100, 100, 100, 0.7)'
    ]
    }
};

// Show notification
function showNotification(message, type = 'info', duration = 5000) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
    notification.classList.remove('show');
    }, duration);
}

// Initialize charts
function initCharts() {
    // Downloads over time chart
    const downloadsCtx = document.getElementById('downloadsChart').getContext('2d');
    downloadsChart = new Chart(downloadsCtx, {
    type: 'line',
    data: {
        labels: analyticsData.downloadsOverTime.labels,
        datasets: [{
        label: 'Downloads',
        data: analyticsData.downloadsOverTime.data,
        borderColor: '#7c5cff',
        backgroundColor: 'rgba(124, 92, 255, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#7c5cff',
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
        legend: {
            display: false
        }
        },
        scales: {
        y: {
            beginAtZero: true,
            grid: {
            color: 'rgba(148, 163, 184, 0.1)'
            },
            ticks: {
            color: 'rgba(148, 163, 184, 0.8)'
            }
        },
        x: {
            grid: {
            color: 'rgba(148, 163, 184, 0.1)'
            },
            ticks: {
            color: 'rgba(148, 163, 184, 0.8)'
            }
        }
        }
    }
    });

    // Platform distribution chart
    const platformsCtx = document.getElementById('platformsChart').getContext('2d');
    platformsChart = new Chart(platformsCtx, {
    type: 'doughnut',
    data: {
        labels: analyticsData.platformDistribution.labels,
        datasets: [{
        data: analyticsData.platformDistribution.data,
        backgroundColor: analyticsData.platformDistribution.colors,
        borderWidth: 0,
        hoverOffset: 12
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
        legend: {
            position: 'right',
            labels: {
            color: 'rgba(148, 163, 184, 0.8)',
            padding: 15,
            usePointStyle: true,
            pointStyle: 'circle'
            }
        }
        },
        cutout: '70%'
    }
    });
}

// Update charts based on selected date range
function updateCharts(dateRange) {
    // In a real app, this would fetch new data based on the date range
    // For this example, we'll just modify the existing data slightly
    const factor = dateRange / 30; // Scale data based on selected range
    
    // Update downloads data
    const newDownloadsData = analyticsData.downloadsOverTime.data.map(value => 
    Math.round(value * factor)
    );
    downloadsChart.data.datasets[0].data = newDownloadsData;
    downloadsChart.update();
    
    showNotification(`Data updated for ${dateRange} days`, 'success');
}

// Export data function
function exportData() {
    showNotification('Preparing data for export...', 'info');
    
    // Simulate export process
    setTimeout(() => {
    showNotification('Data exported successfully', 'success');
    // In a real app, this would trigger a file download
    }, 1500);
}

// Refresh data function
function refreshData() {
    refreshDataBtn.innerHTML = '<div class="spinner"></div>';
    refreshDataBtn.disabled = true;
    
    // Simulate data refresh
    setTimeout(() => {
    // Update charts with current date range
    updateCharts(parseInt(dateRangeFilter.value));
    
    refreshDataBtn.innerHTML = '<i class="bi bi-arrow-clockwise"></i> Refresh Data';
    refreshDataBtn.disabled = false;
    }, 2000);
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

// Initialize analytics page
function initAnalyticsPage() {
    // Set up event listeners
    dateRangeFilter.addEventListener('change', () => {
    updateCharts(parseInt(dateRangeFilter.value));
    });
    
    exportDataBtn.addEventListener('click', exportData);
    refreshDataBtn.addEventListener('click', refreshData);
    viewAllActivityBtn.addEventListener('click', () => {
    showNotification('Viewing all activity', 'info');
    // In a real app, this would navigate to an activity page
    });
    
    // Initialize charts
    initCharts();
    
    console.log('Analytics page initialized');
}

// Initialize the page when it loads
document.addEventListener('DOMContentLoaded', initAnalyticsPage);