const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const DATA_FILE = path.join(__dirname, "data", "notes.json");

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Read notes
app.get("/api/notes", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(notes);
});

// Create note
app.post("/api/notes", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(DATA_FILE));
  const newNote = { id: Date.now(), ...req.body };
  notes.push(newNote);
  fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
  res.status(201).json(newNote);
});

// Update note
app.put("/api/notes/:id", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(DATA_FILE));
  const id = parseInt(req.params.id);
  const updatedNotes = notes.map((note) =>
    note.id === id ? { ...note, ...req.body } : note
  );
  fs.writeFileSync(DATA_FILE, JSON.stringify(updatedNotes, null, 2));
  res.json({ message: "Note updated" });
});

// Delete note
app.delete("/api/notes/:id", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(DATA_FILE));
  const id = parseInt(req.params.id);
  const filteredNotes = notes.filter((note) => note.id !== id);
  fs.writeFileSync(DATA_FILE, JSON.stringify(filteredNotes, null, 2));
  res.json({ message: "Note deleted" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
