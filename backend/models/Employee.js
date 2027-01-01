const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  employeeId: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  phone: {
    type: String
  },

  department: {
    type: String
  },

  designation: {
    type: String
  },

  dateOfBirth: {
    type: Date,
    required: true
  },

  joiningDate: {
    type: Date
  }
});

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;