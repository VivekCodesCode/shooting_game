// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let reviews = []; // in-memory store (will reset on restart)

// Save review
app.post("/reviews", (req, res) => {
  const { name, stars, comment } = req.body;
  if (!name || !stars) {
    return res.status(400).json({ error: "Name and stars required" });
  }
  const review = {
    id: Date.now(),
    name: name.trim().substring(0, 30),
    stars: Math.min(Math.max(parseInt(stars), 1), 5),
    comment: comment ? comment.trim().substring(0, 200) : "",
    date: new Date().toISOString()
  };
  reviews.push(review);
  res.json({ message: "Review saved", review });
});

// Get all reviews
app.get("/reviews", (req, res) => {
  res.json(reviews);
});

app.listen(PORT, () => {
  console.log(`Review backend running on http://localhost:${PORT}`);
});
