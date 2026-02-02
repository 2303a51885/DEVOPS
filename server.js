const express = require("express");
const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Calculator API is running 🚀");
});

// Addition
app.get("/add", (req, res) => {
  const { a, b } = req.query;
  res.json({ result: Number(a) + Number(b) });
});

// Subtraction
app.get("/sub", (req, res) => {
  const { a, b } = req.query;
  res.json({ result: Number(a) - Number(b) });
});

// Multiplication
app.get("/mul", (req, res) => {
  const { a, b } = req.query;
  res.json({ result: Number(a) * Number(b) });
});

// Division
app.get("/div", (req, res) => {
  const { a, b } = req.query;
  if (Number(b) === 0) {
    return res.json({ error: "Division by zero not allowed" });
  }
  res.json({ result: Number(a) / Number(b) });
});

// Server start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Calculator server running on http://localhost:${PORT}`);
});
