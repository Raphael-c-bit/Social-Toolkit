// DOM elements
const notification = document.getElementById('notification');

// QR Code elements
const qrType = document.getElementById('qrType');
const urlInput = document.getElementById('urlInput');
const vcardInput = document.getElementById('vcardInput');
const generateQrBtn = document.getElementById('generateQrBtn');
const qrcodeDiv = document.getElementById('qrcode');
const qrDownloadSection = document.getElementById('qrDownloadSection');
const enableAnalytics = document.getElementById('enableAnalytics');
const analyticsOptions = document.getElementById('analyticsOptions');

// Show notification
function showNotification(message, type = 'info', duration = 5000) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
    notification.classList.remove('show');
    }, duration);
}

// QR Code functionality
// Show/hide inputs based on QR type
qrType.addEventListener('change', toggleQrInputs);
function toggleQrInputs() {
    const type = qrType.value;
    urlInput.classList.add('hidden');
    vcardInput.classList.add('hidden');
    
    if (type === 'url' || type === 'wifi' || type === 'sms' || 
        type === 'email' || type === 'paypal' || type === 'crypto' ||
        type === 'event' || type === 'social') {
    urlInput.classList.remove('hidden');
    // Update placeholder based on type
    const placeholderTexts = {
        'url': 'https://example.com',
        'wifi': 'WIFI:T:WPA;S:NetworkName;P:Password;;',
        'sms': 'SMSTO:1234567890:Your message here',
        'email': 'mailto:email@example.com',
        'paypal': 'https://paypal.me/yourusername/10.00',
        'crypto': 'bitcoin:1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        'event': 'BEGIN:VEVENT\nSUMMARY:Event Name\nDTSTART:20231231T200000\nDTEND:20231231T230000\nLOCATION:Event Location\nEND:VEVENT',
        'social': 'https://twitter.com/username'
    };
    document.getElementById('qrText').placeholder = placeholderTexts[type] || 'Enter content';
    } else if (type === 'vcard') {
    vcardInput.classList.remove('hidden');
    } else if (type === 'mecard') {
    urlInput.classList.remove('hidden');
    document.getElementById('qrText').placeholder = 'MECARD:N:Lastname,Firstname;TEL:1234567890;EMAIL:email@example.com;;';
    }
}

// Analytics toggle
enableAnalytics.addEventListener('change', function() {
    analyticsOptions.classList.toggle('hidden', !this.checked);
});

// Generate QR code
generateQrBtn.addEventListener('click', generateQRCode);

function generateQRCode() {
    const type = qrType.value;
    let text = '';
    
    if (type === 'vcard') {
    text = document.getElementById('vcardData').value;
    } else {
    text = document.getElementById('qrText').value;
    }
    
    if (!text) {
    showNotification('Please enter content for the QR code', 'error');
    return;
    }
    
    const qrColor = document.getElementById('qrColor').value;
    const bgColor = document.getElementById('bgColor').value;
    
    // Clear previous QR code
    qrcodeDiv.innerHTML = '';
    
    // Generate QR code
    QRCode.toCanvas(qrcodeDiv, text, {
    width: 200,
    height: 200,
    color: {
        dark: qrColor,
        light: bgColor
    },
    margin: 1
    }, function(error) {
    if (error) {
        showNotification('Error generating QR code: ' + error, 'error');
        console.error(error);
    } else {
        // Add logo if uploaded
        const logoUpload = document.getElementById('logoUpload');
        if (logoUpload.files.length > 0) {
        addLogoToQR(logoUpload.files[0]);
        }
        
        qrDownloadSection.classList.remove('hidden');
        showNotification('QR code generated successfully!', 'success');
    }
    });
}

function addLogoToQR(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
        const logoOverlay = document.createElement('div');
        logoOverlay.className = 'logo-overlay';
        
        const logoImg = document.createElement('img');
        logoImg.src = e.target.result;
        logoOverlay.appendChild(logoImg);
        
        qrcodeDiv.appendChild(logoOverlay);
    };
    img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Download handlers for QR code
document.getElementById('downloadQrPNG').addEventListener('click', function() {
    showNotification('PNG download would be generated here', 'info');
});

document.getElementById('downloadQrSVG').addEventListener('click', function() {
    showNotification('SVG download would be generated here', 'info');
});

document.getElementById('downloadQrPDF').addEventListener('click', function() {
    showNotification('PDF download would be generated here', 'info');
});

// Initialize the QR generator when page loads
document.addEventListener('DOMContentLoaded', function() {
    toggleQrInputs(); // Initialize the correct input fields
    showNotification('QR Code Generator loaded successfully', 'success', 3000);
});