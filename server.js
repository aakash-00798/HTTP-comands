const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// === Data Stores ===
let marks = [];
let seating = [];
let duties = [];

// === Marks API ===
app.get("/marks", (req, res) => res.json(marks));
app.post("/marks", (req, res) => {
  marks.push(req.body);
  res.json({ message: "Mark added", data: req.body });
});

// === Seating API ===
app.get("/seating", (req, res) => res.json(seating));
app.post("/seating", (req, res) => {
  seating.push(req.body);
  res.json({ message: "Seating added", data: req.body });
});

// === Duties API ===
app.get("/duties", (req, res) => res.json(duties));
app.post("/duties", (req, res) => {
  duties.push(req.body);
  res.json({ message: "Duty added", data: req.body });
});

// === Serve UI ===
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
