const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const analyzeTicket = require("./analyzer");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/tickets/analyze", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const result = analyzeTicket(message);

  db.run(
    `INSERT INTO tickets (message, category, priority, keywords, confidence)
     VALUES (?, ?, ?, ?, ?)`,
    [
      message,
      result.category,
      result.priority,
      JSON.stringify(result.keywords),
      result.confidence
    ]
  );

  res.json(result);
});

app.get("/tickets", (req, res) => {
  db.all("SELECT * FROM tickets ORDER BY created_at DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});