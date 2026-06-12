const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true,
    unique: true, // Same email thoo duplicate entries raakunda block chesthundhi
    lowercase: true, // Auto lowercase entry configuration
    trim: true 
  },
  dept: { 
    type: String, 
    required: true // Frontend 'dept' state variable values parsing direct match layout
  },
  salary: { 
    type: Number, 
    required: true 
  }
});

module.exports = mongoose.model("Employee", employeeSchema);