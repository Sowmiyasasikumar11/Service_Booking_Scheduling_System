// Frontend Controller with API Integration
const API_URL = 'http://localhost:5000/api';

class BookingController {
    constructor() {
        this.timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
        this.selectedSlot = null;
        this.showingAll = false;
        this.init();
    }

    async init() {
        // Check if user is logged in
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || user.role !== 'customer') {
            window.location.href = 'login.html';
            return;
        }
        
        await this.cleanOldBookings();
        this.setupEventListeners();
        this.setMinDate();
        await this.renderTimeSlots();
        await this.renderAppointments();
    }

    setupEventListeners() {
        document.getElementById('bookingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleBooking();
        });

        document.getElementById('date').addEventListener('change', () => {
            this.selectedSlot = null;
            this.renderTimeSlots();
        });

        document.getElementById('toggleBtn').addEventListener('click', () => {
            this.toggleView();
        });
    }

    setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').min = today;
        document.getElementById('date').value = today;
    }

    async renderTimeSlots() {
        const container = document.getElementById('timeSlots');
        const date = document.getElementById('date').value;
        container.innerHTML = '';

        try {
            const response = await fetch(`${API_URL}/bookings/date/${date}`);
            const result = await response.json();
            const bookedSlots = result.data.map(b => b.time);

            this.timeSlots.forEach(time => {
                const slot = document.createElement('div');
                slot.className = 'time-slot';
                slot.textContent = time;

                if (bookedSlots.includes(time)) {
                    slot.classList.add('booked');
                } else {
                    slot.onclick = () => this.selectSlot(slot, time);
                }

                container.appendChild(slot);
            });
        } catch (error) {
            this.showMessage('Error loading slots', 'error');
        }
    }

    selectSlot(element, time) {
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        element.classList.add('selected');
        this.selectedSlot = time;
    }

    async handleBooking() {
        if (!this.selectedSlot) {
            alert('Please select a time slot');
            return;
        }

        const booking = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: this.selectedSlot
        };

        try {
            const response = await fetch(`${API_URL}/bookings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(booking)
            });

            const result = await response.json();

            if (result.success) {
                this.showMessage('Booking confirmed successfully!', 'success');
                this.resetForm();
                await this.renderTimeSlots();
                await this.renderAppointments();
            } else {
                this.showMessage(result.message, 'error');
            }
        } catch (error) {
            this.showMessage('Error creating booking', 'error');
        }
    }

    resetForm() {
        document.getElementById('bookingForm').reset();
        this.selectedSlot = null;
        this.setMinDate();
        this.renderTimeSlots();
    }

    async renderAppointments() {
        const container = document.getElementById('appointmentsList');
        
        try {
            const endpoint = this.showingAll ? '/bookings/future' : `/bookings/date/${new Date().toISOString().split('T')[0]}`;
            const response = await fetch(`${API_URL}${endpoint}`);
            const result = await response.json();

            if (result.data.length === 0) {
                container.innerHTML = '<p>No appointments</p>';
                return;
            }

            container.innerHTML = result.data.map(apt => `
                <div class="appointment-item">
                    <strong>${apt.date} at ${apt.time}</strong><br>
                    ${apt.name} | ${apt.service}<br>
                    <small>${apt.phone}</small>
                </div>
            `).join('');
        } catch (error) {
            container.innerHTML = '<p>Error loading appointments</p>';
        }
    }

    async toggleView() {
        this.showingAll = !this.showingAll;
        document.getElementById('toggleBtn').textContent = 
            this.showingAll ? 'Show Today Only' : 'View All';
        await this.renderAppointments();
    }

    async cleanOldBookings() {
        try {
            await fetch(`${API_URL}/bookings/cleanup/old`, { method: 'DELETE' });
        } catch (error) {
            console.error('Error cleaning old bookings');
        }
    }

    showMessage(text, type) {
        const msg = document.getElementById('message');
        msg.textContent = text;
        msg.className = type;
        setTimeout(() => msg.style.display = 'none', 3000);
    }
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {
    new BookingController();
});
