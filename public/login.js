const API_URL = 'http://localhost:5000/api';

function switchTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tab).classList.add('active');
}

// Customer Login
document.getElementById('customerLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('custUsername').value;
    const password = document.getElementById('custPassword').value;
    
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const result = await response.json();
        
        if (result.success && result.data.role === 'customer') {
            localStorage.setItem('user', JSON.stringify(result.data));
            window.location.href = 'index.html';
        } else {
            showMessage('Invalid customer credentials', 'error');
        }
    } catch (error) {
        showMessage('Login failed', 'error');
    }
});

// Admin Login
document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const result = await response.json();
        
        if (result.success && result.data.role === 'admin') {
            localStorage.setItem('user', JSON.stringify(result.data));
            window.location.href = 'admin.html';
        } else {
            showMessage('Invalid admin credentials', 'error');
        }
    } catch (error) {
        showMessage('Login failed', 'error');
    }
});

function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = type;
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 3000);
}
