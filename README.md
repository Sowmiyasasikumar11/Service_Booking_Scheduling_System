# BeautyHub - Full Stack Booking System with MongoDB

## 🏗️ Full Stack Architecture

### **Frontend (Client-Side)**
- **HTML** - User Interface
- **CSS** - Responsive Design
- **JavaScript** - API Integration & UI Logic

### **Backend (Server-Side)**
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Modeling)

## 📁 Project Structure

```
Service Booking and Scheduling System/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   └── Booking.js           # MongoDB Schema
├── routes/
│   └── bookings.js          # API Routes (CRUD)
├── public/
│   ├── index.html           # Frontend UI
│   ├── styles.css           # Styling
│   └── app.js               # Frontend Logic
├── server.js                # Express Server
├── package.json             # Dependencies
├── .env                     # Environment Variables
└── README.md                # Documentation
```

## 🚀 Setup Instructions

### 1. Install MongoDB
Download and install MongoDB from: https://www.mongodb.com/try/download/community

### 2. Install Dependencies
```bash
npm install
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Start Server
```bash
npm start
```

### 5. Access Application
Open browser: http://localhost:5000

## 📡 API Endpoints

### CREATE
- `POST /api/bookings` - Create new booking

### READ
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/date/:date` - Get bookings by date
- `GET /api/bookings/future` - Get future bookings

### UPDATE
- `PUT /api/bookings/:id` - Update booking

### DELETE
- `DELETE /api/bookings/:id` - Delete booking
- `DELETE /api/bookings/cleanup/old` - Clean old bookings

## 🎯 Features
✅ Full CRUD Operations
✅ MongoDB Integration
✅ RESTful API
✅ Real-time Slot Availability
✅ Responsive Design
✅ Auto-cleanup Past Appointments
✅ MVC Architecture

## 🛠️ Technologies
- **Frontend**: HTML5, CSS3, JavaScript (ES6)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Tools**: npm, nodemon

## 📝 Environment Variables
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/beautyhub
```
