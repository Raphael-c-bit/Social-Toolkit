// ============================================
  // BACKEND INTEGRATION POINTS - CONNECT YOUR SERVER HERE
  // ============================================
  
  // Replace these URLs with your actual backend endpoints
  const API_BASE_URL = 'https://your-backend-domain.com/api';
  const ENDPOINTS = {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    VERIFY_TOKEN: `${API_BASE_URL}/auth/verify`,
    USER_PROFILE: `${API_BASE_URL}/user/profile`,
    // Add other endpoints as needed
  };
  
  // Authentication state
  let isLoggedIn = false;
  let currentUser = null;
  let authToken = null;

  // DOM elements
  const preview = document.getElementById('preview');
  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');
  const closeModalBtn = document.getElementById('closeModal');
  const closeRegisterModalBtn = document.getElementById('closeRegisterModal');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const showRegisterBtn = document.getElementById('showRegister');
  const showLoginBtn = document.getElementById('showLogin');
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const userSection = document.getElementById('userSection');
  const loggedInSection = document.getElementById('loggedInSection');
  const userName = document.getElementById('userName');
  const userAvatar = document.getElementById('userAvatar');
  const notification = document.getElementById('notification');
  
  // Show notification
  function showNotification(message, type = 'info', duration = 5000) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
      notification.classList.remove('show');
    }, duration);
  }
  
  // ============================================
  // BACKEND INTEGRATION: Check login status with server
  // ============================================
  async function checkLoginStatus() {
    // Check if we have a stored token
    const token = localStorage.getItem('authToken');
    if (!token) return false;
    
    try {
      // Verify token with server
      const response = await fetch(ENDPOINTS.VERIFY_TOKEN, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const userData = await response.json();
        authToken = token;
        currentUser = userData;
        isLoggedIn = true;
        updateUIForLoggedIn();
        enableTools();
        showNotification(`Welcome back, ${currentUser.name}!`, 'success', 3000);
        return true;
      } else {
        // Token is invalid, clear it
        localStorage.removeItem('authToken');
        return false;
      }
    } catch (error) {
      console.error('Error verifying token:', error);
      return false;
    }
  }
  
  // Show login modal
  function showLoginModal() {
    loginModal.style.display = 'flex';
    registerModal.style.display = 'none';
    document.getElementById('email').focus();
  }
  
  // Show register modal
  function showRegisterModal() {
    registerModal.style.display = 'flex';
    loginModal.style.display = 'none';
    document.getElementById('regName').focus();
  }
  
  // Close modals
  function closeModals() {
    loginModal.style.display = 'none';
    registerModal.style.display = 'none';
  }
  
  // ============================================
  // BACKEND INTEGRATION: Handle login with server
  // ============================================
  async function handleLogin(email, password) {
    // Simple validation
    if (!email || !password) {
      showNotification('Please enter both email and password', 'error');
      return false;
    }
    
    if (!isValidEmail(email)) {
      showNotification('Please enter a valid email address', 'error');
      return false;
    }
    
    // Show loading state
    const loginButton = document.getElementById('loginSubmit');
    const originalText = loginButton.innerHTML;
    loginButton.innerHTML = '<div class="spinner"></div>';
    loginButton.disabled = true;
    
    try {
      // Send login request to server
      const response = await fetch(ENDPOINTS.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Save token and user data
        authToken = data.token;
        currentUser = data.user;
        
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        isLoggedIn = true;
        
        // Update UI
        updateUIForLoggedIn();
        closeModals();
        
        // Enable tools
        enableTools();
        
        showNotification('Login successful!', 'success');
        return true;
      } else {
        showNotification(data.message || 'Login failed', 'error');
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      showNotification('Network error. Please try again.', 'error');
      return false;
    } finally {
      // Reset button
      loginButton.innerHTML = originalText;
      loginButton.disabled = false;
    }
  }
  
  // Email validation
  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  // ============================================
  // BACKEND INTEGRATION: Handle registration with server
  // ============================================
  async function handleRegistration(name, email, password, confirmPassword) {
    // Simple validation
    if (!name || !email || !password || !confirmPassword) {
      showNotification('Please fill in all fields', 'error');
      return false;
    }
    
    if (!isValidEmail(email)) {
      showNotification('Please enter a valid email address', 'error');
      return false;
    }
    
    if (password !== confirmPassword) {
      showNotification('Passwords do not match', 'error');
      return false;
    }
    
    if (password.length < 6) {
      showNotification('Password must be at least 6 characters', 'error');
      return false;
    }
    
    // Show loading state
    const registerButton = document.getElementById('registerSubmit');
    const originalText = registerButton.innerHTML;
    registerButton.innerHTML = '<div class="spinner"></div>';
    registerButton.disabled = true;
    
    try {
      // Send registration request to server
      const response = await fetch(ENDPOINTS.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Save token and user data
        authToken = data.token;
        currentUser = data.user;
        
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        isLoggedIn = true;
        
        // Update UI
        updateUIForLoggedIn();
        closeModals();
        
        // Enable tools
        enableTools();
        
        showNotification('Account created successfully!', 'success');
        return true;
      } else {
        showNotification(data.message || 'Registration failed', 'error');
        return false;
      }
    } catch (error) {
      console.error('Registration error:', error);
      showNotification('Network error. Please try again.', 'error');
      return false;
    } finally {
      // Reset button
      registerButton.innerHTML = originalText;
      registerButton.disabled = false;
    }
  }
  
  // ============================================
  // BACKEND INTEGRATION: Handle logout with server
  // ============================================
  async function handleLogout() {
    try {
      // Send logout request to server
      await fetch(ENDPOINTS.LOGOUT, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local data regardless of server response
      isLoggedIn = false;
      currentUser = null;
      authToken = null;
      
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
      
      // Update UI
      userSection.style.display = 'flex';
      loggedInSection.style.display = 'none';
      
      // Disable tools
      disableTools();
      
      showNotification('You have been logged out', 'info');
    }
  }
  
  // Update UI for logged in state
  function updateUIForLoggedIn() {
    userSection.style.display = 'none';
    loggedInSection.style.display = 'flex';
    userName.textContent = currentUser.name;
    userAvatar.textContent = currentUser.avatar;
  }
  
  // Enable tools when logged in
  function enableTools() {
    const toolCards = document.querySelectorAll('.tool-card');
    const inputs = document.querySelectorAll('.form-control, .form-select');
    const buttons = document.querySelectorAll('.tool-card .btn');
    
    toolCards.forEach(card => {
      card.classList.remove('login-required');
    });
    
    inputs.forEach(input => {
      input.disabled = false;
    });
    
    buttons.forEach(button => {
      if (button.textContent.includes('Login')) {
        if (button.parentElement.querySelector('input[type="file"]')) {
          button.innerHTML = '<i class="bi bi-arrow-repeat" aria-hidden="true"></i> Convert File';
          button.onclick = convertFile;
        } else if (button.parentElement.querySelector('textarea')) {
          button.innerHTML = '<i class="bi bi-plus-circle" aria-hidden="true"></i> Generate QR Code';
          button.onclick = generateQR;
        } else {
          const toolType = button.closest('.tool-card').querySelector('.tool-title').textContent;
          if (toolType === 'Video Downloader') {
            button.innerHTML = '<i class="bi bi-download" aria-hidden="true"></i> Download Video';
            button.onclick = downloadVideo;
          } else if (toolType === 'Tweet Capture') {
            button.innerHTML = '<i class="bi bi-box-arrow-down" aria-hidden="true"></i> Capture Tweet';
            button.onclick = extractTweet;
          } else if (toolType === 'Content Analytics') {
            button.innerHTML = '<i class="bi bi-bar-chart" aria-hidden="true"></i> Analyze Content';
            button.onclick = analyzeContent;
          }
        }
      }
    });
    
    // Enable text tools buttons
    const textToolButtons = document.querySelectorAll('.tool-card .btn:not(.primary)');
    textToolButtons.forEach(button => {
      if (button.textContent === 'UPPER') {
        button.onclick = () => convertCase('upper');
      } else if (button.textContent === 'lower') {
        button.onclick = () => convertCase('lower');
      } else if (button.textContent === 'Title') {
        button.onclick = () => convertCase('title');
      }
    });
    
    // Enable main input field
    document.querySelector('.hero .input').disabled = false;
    document.querySelector('.hero .btn.primary').textContent = 'Process Content';
    document.querySelector('.hero .btn.primary').onclick = fakeLoad;
  }
  
  // Disable tools when logged out
  function disableTools() {
    const inputs = document.querySelectorAll('.form-control, .form-select');
    const buttons = document.querySelectorAll('.tool-card .btn.primary');
    
    inputs.forEach(input => {
      input.disabled = true;
    });
    
    buttons.forEach(button => {
      const toolType = button.closest('.tool-card').querySelector('.tool-title').textContent;
      button.innerHTML = '<i class="bi bi-box-arrow-in-right" aria-hidden="true"></i> Login to Access';
      button.onclick = showLoginModal;
    });
    
    // Disable main input field
    document.querySelector('.hero .input').disabled = true;
    document.querySelector('.hero .btn.primary').textContent = 'Login to Get Started';
    document.querySelector('.hero .btn.primary').onclick = showLoginModal;
  }
  
  // Event listeners
  closeModalBtn.addEventListener('click', closeModals);
  closeRegisterModalBtn.addEventListener('click', closeModals);
  
  loginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    showLoginModal();
  });
  
  registerBtn.addEventListener('click', function(e) {
    e.preventDefault();
    showRegisterModal();
  });
  
  logoutBtn.addEventListener('click', function(e) {
    e.preventDefault();
    handleLogout();
  });
  
  showRegisterBtn.addEventListener('click', function(e) {
    e.preventDefault();
    loginModal.style.display = 'none';
    registerModal.style.display = 'flex';
  });
  
  showLoginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    registerModal.style.display = 'none';
    loginModal.style.display = 'flex';
  });
  
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    handleLogin(email, password);
  });
  
  registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    handleRegistration(name, email, password, confirmPassword);
  });
  
  // Close modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === loginModal) {
      closeModals();
    }
    if (e.target === registerModal) {
      closeModals();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModals();
    }
  });

  // Theme toggle function
  function toggleTheme(){
    const dark = document.body.dataset.theme !== 'light';
    if(dark){
      document.body.dataset.theme = 'light';
      document.documentElement.style.setProperty('--bg','#f6f8ff');
      document.documentElement.style.setProperty('--bg-soft','#ffffff');
      document.documentElement.style.setProperty('--card','#ffffff');
      document.documentElement.style.setProperty('--text','#0b1020');
      document.documentElement.style.setProperty('--muted','#475569');
      showNotification('Light theme activated', 'info', 2000);
    }else{
      document.body.dataset.theme='';
      document.documentElement.style.setProperty('--bg','#0b1020');
      document.documentElement.style.setProperty('--bg-soft','#0f1731');
      document.documentElement.style.setProperty('--card','#0f172a');
      document.documentElement.style.setProperty('--text','#e2e8f0');
      document.documentElement.style.setProperty('--muted','#94a3b8');
      showNotification('Dark theme activated', 'info', 2000);
    }
  }
  
  function fakeLoad(){
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const url = document.querySelector('.hero .input').value;
    if (!url) {
      showNotification('Please enter a URL first', 'error');
      return;
    }
    
    preview.classList.add('loading');
    const old = preview.style.boxShadow;
    preview.style.boxShadow = '0 0 0 2px rgba(124,92,255,.6), var(--shadow)';
    
    // Show loading on button
    const button = document.querySelector('.hero .btn.primary');
    button.classList.add('loading');
    
    setTimeout(()=>{ 
      preview.style.boxShadow = old; 
      preview.classList.remove('loading');
      button.classList.remove('loading');
      showNotification('Content processed successfully!', 'success');
    }, 1500);
  }
  
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu functionality
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  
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

  // Universal Content Tools Functions
  function downloadVideo() {
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const url = document.querySelector('input[placeholder="Paste video URL here..."]').value;
    if (!url) {
      showNotification('Please enter a video URL', 'error');
      return;
    }
    
    // Show loading state
    const button = document.querySelector('.tool-card:nth-child(1) .btn.primary');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="spinner"></div>';
    button.disabled = true;
    
    setTimeout(() => {
      showResults('Video Download Demo', `This would download video from: ${url}<br><br>⚠️ This is a demo only. Actual video downloading requires server-side processing and may violate terms of service of video platforms.`);
      button.innerHTML = originalText;
      button.disabled = false;
      showNotification('Video download simulated (demo only)', 'info');
    }, 1500);
  }

  function extractTweet() {
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const url = document.querySelector('input[placeholder="Paste tweet URL here..."]').value;
    if (!url) {
      showNotification('Please enter a tweet URL', 'error');
      return;
    }
    
    // Show loading state
    const button = document.querySelector('.tool-card:nth-child(2) .btn.primary');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="spinner"></div>';
    button.disabled = true;
    
    setTimeout(() => {
      showResults('Tweet Capture Demo', `This would capture tweet from: ${url}<br><br>⚠️ This is a demo only. Actual tweet capture requires API access and authentication.`);
      button.innerHTML = originalText;
      button.disabled = false;
      showNotification('Tweet capture simulated (demo only)', 'info');
    }, 1500);
  }

  function analyzeContent() {
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const url = document.querySelector('input[placeholder="Paste post URL for analytics..."]').value;
    if (!url) {
      showNotification('Please enter a post URL', 'error');
      return;
    }
    
    // Show loading state
    const button = document.querySelector('.tool-card:nth-child(6) .btn.primary');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="spinner"></div>';
    button.disabled = true;
    
    setTimeout(() => {
      showResults('Content Analytics Demo', `This would analyze content from: ${url}<br><br>⚠️ This is a demo only. Actual content analytics requires API access to social platforms.`);
      button.innerHTML = originalText;
      button.disabled = false;
      showNotification('Content analysis simulated (demo only)', 'info');
    }, 1500);
  }

  // Working file converter (basic image conversion)
  function convertFile() {
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const fileInput = document.getElementById('fileInput');
    const format = document.getElementById('convertFormat').value;
    
    if (!fileInput.files[0]) {
      showNotification('Please select a file', 'error');
      return;
    }
    
    if (!format) {
      showNotification('Please select an output format', 'error');
      return;
    }

    // Show loading state
    const button = document.querySelector('.tool-card:nth-child(3) .btn.primary');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="spinner"></div>';
    button.disabled = true;
    
    const file = fileInput.files[0];
    if (file.type.startsWith('image/')) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = function() {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        const mimeType = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
        canvas.toBlob(function(blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `converted.${format}`;
          a.click();
          URL.revokeObjectURL(url);
          
          button.innerHTML = originalText;
          button.disabled = false;
          showNotification('File converted successfully!', 'success');
        }, mimeType);
      };
      
      img.src = URL.createObjectURL(file);
      showResults('File Conversion', `Converting ${file.name} to ${format.toUpperCase()}...`);
    } else {
      showResults('File Conversion', 'Currently only image conversion is supported in this demo.');
      button.innerHTML = originalText;
      button.disabled = false;
      showNotification('Only image files are supported in this demo', 'warning');
    }
  }

  // QR Code generator
  function generateQR() {
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const text = document.getElementById('qrText').value;
    if (!text) {
      showNotification('Please enter text or URL', 'error');
      return;
    }

    // Show loading state
    const button = document.querySelector('.tool-card:nth-child(4) .btn.primary');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="spinner"></div>';
    button.disabled = true;
    
    setTimeout(() => {
      const size = document.getElementById('qrSize').value;
      // Simple QR code using Google Charts API (for demo purposes)
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(text)}`;
      document.getElementById('qrResult').innerHTML = `
        <img src="${qrUrl}" alt="QR Code for ${text.substring(0, 20)}..." class="img-fluid rounded mx-auto d-block border" style="max-width: 200px;">
        <button onclick="downloadQR('${qrUrl}')" class="btn primary mt-3">
          <i class="bi bi-download me-2" aria-hidden="true"></i>Download QR Code
        </button>
      `;
      
      button.innerHTML = originalText;
      button.disabled = false;
      showNotification('QR code generated successfully!', 'success');
    }, 1000);
  }

  function downloadQR(url) {
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qrcode.png';
    a.click();
    showNotification('QR code downloaded!', 'success');
  }

  // Text tools
  function updateTextStats() {
    const text = document.getElementById('textInput').value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const lines = text.split('\n').length;
    
    document.getElementById('textStats').textContent = `Words: ${words} | Characters: ${chars} | Lines: ${lines}`;
  }

  function convertCase(type) {
    if (!isLoggedIn) {
      showLoginModal();
      return;
    }
    
    const textArea = document.getElementById('textInput');
    const text = textArea.value;
    
    if (!text) {
      showNotification('Please enter some text first', 'error');
      return;
    }
    
    switch(type) {
      case 'upper':
        textArea.value = text.toUpperCase();
        showNotification('Text converted to uppercase', 'success');
        break;
      case 'lower':
        textArea.value = text.toLowerCase();
        showNotification('Text converted to lowercase', 'success');
        break;
      case 'title':
        textArea.value = text.replace(/\w\S*/g, (txt) => 
          txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
        showNotification('Text converted to title case', 'success');
        break;
    }
    updateTextStats();
  }

  // Utility functions
  function showResults(title, content) {
    document.getElementById('resultsArea').style.display = 'block';
    document.getElementById('resultsContent').innerHTML = `
      <h5>${title}</h5>
      <div>${content}</div>
    `;
    document.getElementById('resultsArea').scrollIntoView({ behavior: 'smooth' });
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      showNotification('Copied to clipboard!', 'success');
    });
  }

  // Initialize
  checkLoginStatus();
  updateTextStats();