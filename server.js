const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data", "notes.json");

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.get("/api/notes", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(notes);
});
