
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
// const multer = require("multer");
const bodyParser = require("body-parser");
// Define the MongoDB URI (replace with your own MongoDB URI)
const dbURI = 'mongodb+srv://kaglekraj:4XBOkHngsnFnUa4D@pgdb.mkfyh.mongodb.net/'; // Local MongoDB, or use a MongoDB Atlas URI

// Connect to the MongoDB database using mongoose
mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB successfully');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });


require("dotenv").config();
   
   const app = express();
   app.use(express.json());
   app.use(cors());
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }))

// parse application/json
app.use(bodyParser.json())

   
   // PG Room Schema
   const pgRoomSchema = new mongoose.Schema({
       name: String,
       age: Number,
       email: String,
       contact: Number,
      roomtype: String,
   });
   
   const PGRoom = mongoose.model("PGRoom", pgRoomSchema);

  //  const storage = multer.diskStorage({
  //   destination: (req, file, cb) => {
  //     cb(null, 'uploads/'); // Define the upload folder
  //   },
  //   filename: (req, file, cb) => {
  //     cb(null, Date.now() + '-' + file.originalname); // Define file naming
  //   }
  // });
  
  // const upload = multer({ storage: storage }); // Initialize multer
   // Add PG Room Endpoint
   app.post("/api/pg-room", async (req, res) => {
    try {
      console.log('Query Parameters:', req.query); // Access query parameters from URL
  
      // Prepare data for saving in MongoDB
      const newRoomData = {
        name: req.query.name,
        age: req.query.age,
        email: req.query.email,
        contact: req.query.contact,
        roomtype: req.query.roomtype,
      };
  
      const newRoom = new PGRoom(newRoomData);
      await newRoom.save();
  
      res.status(201).json({ message: "You Registered successfully", room: newRoom });
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: "Failed to Register Your details" });
    }
  });
   
   // Remove PG Room Endpoint
   app.delete("/api/pg-room/:id", async (req, res) => {
       try {
           const deletedRoom = await PGRoom.findByIdAndDelete(req.params.id);
           if (!deletedRoom) {
               return res.status(404).json({ error: "PG Room not found" });
           }
           res.status(200).json({ message: "PG Room removed successfully" });
       } catch (error) {
           res.status(500).json({ error: "Failed to remove PG room" });
       }
   });
   
   // Fetch PG Rooms Endpoint
   app.get("/api/pg-rooms", async (req, res) => {
       try {
           const rooms = await PGRoom.find();
           res.status(200).json(rooms);
       } catch (error) {
           res.status(500).json({ error: "Failed to fetch PG rooms" });
       }
   });

   // Fetch PG delete
   // DELETE student by ID
   // DELETE student by ID
 

   
   // Start Server
   const PORT = process.env.PORT || 5000;
   app.listen(PORT, () => {
       console.log("Server running on port ${PORT}");
   });
