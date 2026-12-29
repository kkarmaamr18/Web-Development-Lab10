const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number },
  available: { type: Boolean, default: true },
});
const Book = mongoose.model("Book", bookSchema);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.get("/books/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
  const book = await Book.findById(req.params.id);
  if (!book) return res.sendStatus(404);
  res.json(book);
});

app.post("/books", async (req, res) => {
  const book = await Book.create({ ...req.body, available: true });
  res.status(201).json(book);
});

app.delete("/books/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.sendStatus(404);
  res.json(book);
});

app.use((err, req, res, next) => {
  const status = err.name === "ValidationError" ? 400 : err.status || 500;
  if (status === 500) console.log(err);
  res.sendStatus(status);
});

module.exports = app;
