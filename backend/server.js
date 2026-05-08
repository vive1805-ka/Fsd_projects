const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
mongoose.connect(
    "mongodb+srv://fsd_user:Viveka%40355@cluster0.fkkvy2d.mongodb.net/attendanceDB?retryWrites=true&w=majority&appName=Cluster0"
);

mongoose.connection.once("open", () => {
    console.log("MongoDB Atlas Connected");
})

// Schema
const attendanceSchema = new mongoose.Schema({
    name: String,
    status: String,
});

const Attendance = mongoose.model(
    "Attendance",
    attendanceSchema
);

// Insert Data
app.get("/insert", async (req, res) => {
    await Attendance.insertMany([
        { name: "Viveka", status: "Present" },
        { name: "Preethi", status: "Absent" },
        { name: "Rahul", status: "Present" },
    ]);

    res.send("Sample Data Inserted");
});

// GET
app.get("/attendance", async (req, res) => {
    const data = await Attendance.find();
    res.json(data);
});

// PUT
app.put("/attendance/:id", async (req, res) => {
    const updated = await Attendance.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updated);
});

// DELETE
app.delete("/attendance/:id", async (req, res) => {
    await Attendance.findByIdAndDelete(req.params.id);

    res.json({
        message: "Deleted Successfully",
    });
});
// POST - Add Attendance
app.post("/attendance", async (req, res) => {
    try {
        const newAttendance = new Attendance({
            name: req.body.name,
            status: req.body.status,
        });

        await newAttendance.save();

        res.json({
            message: "Attendance Added Successfully",
            data: newAttendance,
        });
    } catch (err) {
        res.json(err);
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});