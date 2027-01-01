const mongoose = require("mongoose");

const reminderLogSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  reminderDate: {
    type: String,
    required: true
  }
});

// Prevent duplicate reminders
reminderLogSchema.index(
  { employeeId: 1, reminderDate: 1 },
  { unique: true }
);

const ReminderLog = mongoose.model(
  "ReminderLog",
  reminderLogSchema
);

module.exports = ReminderLog;