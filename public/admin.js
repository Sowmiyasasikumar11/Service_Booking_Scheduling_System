const API_URL = 'http://localhost:5000/api';

// Check if admin is logged in
const user = JSON.parse(localStorage.getItem('user'));
if (!user || user.role !== 'admin') {
    window.location.href = 'login.html';
}

async function loadAppointments() {
    try {
        const response = await fetch(`${API_URL}/bookings/future`);
        const result = await response.json();
        
        const container = document.getElementById('appointmentsList');
        
        if (result.data.length === 0) {
            container.innerHTML = '<p>No appointments</p>';
            return;
        }
        
        container.innerHTML = result.data.map(apt => `
            <div class="appointment-item">
                <strong>${apt.date} at ${apt.time}</strong><br>
                ${apt.name} | ${apt.service}<br>
                <small>${apt.phone}</small>
                <button onclick="deleteBooking('${apt._id}')" style="margin-top: 10px; background: #dc3545;">Delete</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading appointments');
    }
}

async function deleteBooking(id) {
    if (!confirm('Delete this booking?')) return;
    
    try {
        await fetch(`${API_URL}/bookings/${id}`, { method: 'DELETE' });
        loadAppointments();
    } catch (error) {
        alert('Error deleting booking');
    }
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

document.getElementById('refreshBtn').addEventListener('click', loadAppointments);

loadAppointments();
