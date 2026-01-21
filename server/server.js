const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Get quote by category
app.get("/quotes/:category", (req, res) => {
  const category = req.params.category;

  const sql = "SELECT * FROM quotes WHERE category = ?";
  db.query(sql, [category], (err, results) => {
    if (err) return res.status(500).send(err);
    
    // return random quote
    const randomQuote = results[Math.floor(Math.random() * results.length)];

    res.json(randomQuote);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));