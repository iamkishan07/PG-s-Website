const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  room_id: Number,
  room_type: String,
  price_per_month: Number,
  is_available: Boolean,
  amenities: [String]
});

const hostelSchema = new mongoose.Schema({
  hostel_id: Number,
  hostel_name: String,
  rooms: [roomSchema]
});

module.exports = mongoose.model("Hostel", hostelSchema);
