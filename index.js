// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/pg-booking", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  address: String,
  contactNumber: String,
  assignedRoom: Number,
});

const roomSchema = new mongoose.Schema({
  room_id: Number,
  room_type: String,
  price_per_month: Number,
  is_available: Boolean,
  amenities: [String],
});

const Student = mongoose.model("Student", studentSchema);
const Room = mongoose.model("Room", roomSchema);

// API to book a room
app.post("/api/book-room", async (req, res) => {
  const { name, age, address, contactNumber } = req.body;

  // Find available room
  const room = await Room.findOne({ is_available: true });

  if (!room) {
    return res.status(400).json({ message: "No rooms available." });
  }

  // Assign student to the room
  const student = new Student({
    name,
    age,
    address,
    contactNumber,
    assignedRoom: room.room_id,
  });
  await student.save();

  // Mark the room as booked
  room.is_available = false;
  await room.save();

  res.json({
    message: "Room booked successfully!",
    room_id: room.room_id,
    room_type: room.room_type,
  });
});

// Start server
app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
