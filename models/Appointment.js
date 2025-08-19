const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    date: String,
    doctor: String,
    message: String,
    department: String
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
