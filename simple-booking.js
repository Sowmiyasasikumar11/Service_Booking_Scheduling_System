// Check login
const user = JSON.parse(localStorage.getItem('currentUser'));
if (!user || user.role !== 'customer') {
    window.location.href = 'simple-login.html';
}

const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
let selectedSlot = null;
let showingAll = false;

// Set min date
document.getElementById('date').min = new Date().toISOString().split('T')[0];
document.getElementById('date').value = new Date().toISOString().split('T')[0];

// Render time slots
function renderTimeSlots() {
    const container = document.getElementById('timeSlots');
    const date = document.getElementById('date').value;
    container.innerHTML = '';

    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const cutoffTime = 14 * 60; // 2:00 PM

    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Clean old bookings
    bookings = bookings.filter(b => {
        if (b.date < today) return false;
        if (b.date === today && currentTime >= cutoffTime) return false;
        return true;
    });
    localStorage.setItem('bookings', JSON.stringify(bookings));

    const bookedSlots = bookings.filter(b => b.date === date).map(b => b.time);

    timeSlots.forEach(time => {
        const slot = document.createElement('div');
        slot.className = 'time-slot';
        slot.textContent = time;

        if (bookedSlots.includes(time)) {
            slot.classList.add('booked');
        } else {
            slot.onclick = () => selectSlot(slot, time);
        }

        container.appendChild(slot);
    });
}

function selectSlot(element, time) {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    element.classList.add('selected');
    selectedSlot = time;
}

// Book appointment
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();

    if (!selectedSlot) {
        alert('Please select a time slot');
        return;
    }

    const booking = {
        id: Date.now(),
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        time: selectedSlot,
        userId: user.username
    };

    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    showMessage('Booking confirmed!', 'success');
    document.getElementById('bookingForm').reset();
    document.getElementById('date').value = new Date().toISOString().split('T')[0];
    selectedSlot = null;
    renderTimeSlots();
});

// Date change
document.getElementById('date').addEventListener('change', () => {
    selectedSlot = null;
    renderTimeSlots();
});

function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = type;
    setTimeout(() => msg.style.display = 'none', 3000);
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'simple-login.html';
}

renderTimeSlots();
