const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/hospital')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log(err));

// Models
const Appointment = require('./models/Appointment');

// ✅ Create Patient Schema
const patientSchema = new mongoose.Schema({
    opNumber: String,
    name: String,
    age: String,
    gender: String,
    phone: String,
    email: String,
    address: String,
});
const Patient = mongoose.model('Patient', patientSchema);

// ✅ Import Doctor Routes
const doctorRoutes = require('./routes/doctorRoutes');
app.use('/api/doctors', doctorRoutes);

// -------------------- APPOINTMENT ROUTES --------------------
app.post('/api/appointments', async (req, res) => {
    try {
        const newAppointment = new Appointment(req.body);
        await newAppointment.save();
        res.status(201).json({ message: 'Appointment saved successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/appointments', async (req, res) => {
    try {
        const appointments = await Appointment.find();
        res.json(appointments);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// -------------------- PATIENT ROUTES --------------------
app.post('/api/patients', async (req, res) => {
    try {
        const count = await Patient.countDocuments();
        const newOpNumber = `OP${(count + 1).toString().padStart(3, '0')}`;

        const patient = new Patient({
            opNumber: newOpNumber,
            ...req.body,
        });

        await patient.save();
        res.status(201).json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/api/patients', async (req, res) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});


// -------------------- START SERVER --------------------
app.listen(5000, () => console.log('✅ Backend running at http://localhost:5000'));
