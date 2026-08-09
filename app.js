// Business Logic Layer - Controller
class BookingController {
    constructor() {
        this.timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
        this.selectedSlot = null;
        this.showingAll = false;
        this.init();
    }

    init() {
        api.cleanOldBookings();
        this.setupEventListeners();
        this.setMinDate();
        this.renderTimeSlots();
        this.renderAppointments();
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

    renderTimeSlots() {
        const container = document.getElementById('timeSlots');
        const date = document.getElementById('date').value;
        container.innerHTML = '';

        this.timeSlots.forEach(time => {
            const slot = document.createElement('div');
            slot.className = 'time-slot';
            slot.textContent = time;

            if (!api.isSlotAvailable(date, time)) {
                slot.classList.add('booked');
            } else {
                slot.onclick = () => this.selectSlot(slot, time);
            }

            container.appendChild(slot);
        });
    }

    selectSlot(element, time) {
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        element.classList.add('selected');
        this.selectedSlot = time;
    }

    handleBooking() {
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

        const result = api.createBooking(booking);
        
        if (result.success) {
            this.showMessage('Booking confirmed successfully!');
            this.resetForm();
            this.renderTimeSlots();
            this.renderAppointments();
        }
    }

    resetForm() {
        document.getElementById('bookingForm').reset();
        this.selectedSlot = null;
        this.setMinDate();
        this.renderTimeSlots();
    }

    renderAppointments() {
        const container = document.getElementById('appointmentsList');
        const today = new Date().toISOString().split('T')[0];
        const appointments = this.showingAll 
            ? api.getFutureBookings() 
            : api.getBookingsByDate(today);

        if (appointments.length === 0) {
            container.innerHTML = '<p>No appointments</p>';
            return;
        }

        container.innerHTML = appointments
            .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time))
            .map(apt => `
                <div class="appointment-item">
                    <strong>${apt.date} at ${apt.time}</strong><br>
                    ${apt.name} | ${apt.service}<br>
                    <small>${apt.phone}</small>
                </div>
            `).join('');
    }

    toggleView() {
        this.showingAll = !this.showingAll;
        document.getElementById('toggleBtn').textContent = 
            this.showingAll ? 'Show Today Only' : 'View All';
        this.renderAppointments();
    }

    showMessage(text) {
        const msg = document.getElementById('message');
        msg.textContent = text;
        msg.className = 'success';
        setTimeout(() => msg.style.display = 'none', 3000);
    }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    new BookingController();
});
