const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  qualification: { type: String, required: true },
  experience: { type: String, required: true },
  contact: { type: String, required: true },
  email: { type: String, required: true },
  availableTime: { type: String, required: true },  // ✅ Must be included
});

module.exports = mongoose.model('Doctor', doctorSchema);
