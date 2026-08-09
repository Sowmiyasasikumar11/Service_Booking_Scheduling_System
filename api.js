// Data Access Layer - API Service (Backend Simulation)
class BookingAPI {
    constructor() {
        this.storageKey = 'beautyhub_bookings';
    }

    // CREATE - Add new booking
    createBooking(booking) {
        const bookings = this.getAllBookings();
        booking.id = Date.now();
        bookings.push(booking);
        localStorage.setItem(this.storageKey, JSON.stringify(bookings));
        return { success: true, data: booking };
    }

    // READ - Get all bookings
    getAllBookings() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    // READ - Get bookings by date
    getBookingsByDate(date) {
        return this.getAllBookings().filter(b => b.date === date);
    }

    // READ - Get future bookings
    getFutureBookings() {
        const today = new Date().toISOString().split('T')[0];
        return this.getAllBookings().filter(b => b.date >= today);
    }

    // UPDATE - Update booking
    updateBooking(id, updatedData) {
        const bookings = this.getAllBookings();
        const index = bookings.findIndex(b => b.id === id);
        if (index !== -1) {
            bookings[index] = { ...bookings[index], ...updatedData };
            localStorage.setItem(this.storageKey, JSON.stringify(bookings));
            return { success: true, data: bookings[index] };
        }
        return { success: false, message: 'Booking not found' };
    }

    // DELETE - Remove old bookings
    cleanOldBookings() {
        const today = new Date().toISOString().split('T')[0];
        const bookings = this.getAllBookings().filter(b => b.date >= today);
        localStorage.setItem(this.storageKey, JSON.stringify(bookings));
        return { success: true, message: 'Old bookings cleaned' };
    }

    // DELETE - Delete specific booking
    deleteBooking(id) {
        const bookings = this.getAllBookings().filter(b => b.id !== id);
        localStorage.setItem(this.storageKey, JSON.stringify(bookings));
        return { success: true, message: 'Booking deleted' };
    }

    // Business Logic - Check slot availability
    isSlotAvailable(date, time) {
        const bookings = this.getBookingsByDate(date);
        return !bookings.some(b => b.time === time);
    }
}

// Export API instance
const api = new BookingAPI();
