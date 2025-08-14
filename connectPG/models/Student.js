const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String,
  contact: String,
  assigned_room: Number
});

module.exports = mongoose.model("Student", studentSchema);
