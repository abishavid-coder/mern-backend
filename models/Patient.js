const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Schema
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

// POST: Add new patient
router.post('/', async (req, res) => {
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

// ✅ GET: List all patients
router.get('/list', async (req, res) => {
    try {
        const patients = await Patient.find().sort({ opNumber: 1 });
        res.status(200).json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
