const express = require('express');
const cors = require('cors');
const { Low, JSONFile } = require('lowdb');

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Setup lowdb
const db = new Low(new JSONFile('db.json'));
await db.read();
db.data ||= { students: [], rooms: Array.from({ length: 30 }, (_, i) => ({
  room_id: i + 1,
  room_type: ["Single", "Double", "Triple"][i % 3],
  is_available: true,
})) };

// API to handle booking
app.post('/api/book-room', async (req, res) => {
  const student = req.body;
  const availableRoom = db.data.rooms.find(r => r.is_available);

  if (!availableRoom) {
    return res.status(400).json({ message: "No available rooms!" });
  }

  // Assign room and mark unavailable
  availableRoom.is_available = false;
  student.room_id = availableRoom.room_id;
  db.data.students.push(student);
  await db.write();

  res.json({ message: "Room booked!", room: availableRoom });
});

// Run server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
