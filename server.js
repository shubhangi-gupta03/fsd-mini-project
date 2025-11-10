// backend/server.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/deepfakeDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error(err));

// Schema
const resultSchema = new mongoose.Schema({
  filename: String,
  result: String,
  accuracy: Number,
  date: { type: Date, default: Date.now },
});
const Result = mongoose.model("Result", resultSchema);

// Multer setup for upload folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Upload route
app.post("/upload", upload.single("file"), async (req, res) => {
  const fakeResult = Math.random() > 0.5 ? "REAL" : "FAKE";
  const fakeAccuracy = (Math.random() * 100).toFixed(2);

  const newResult = new Result({
    filename: req.file.originalname,
    result: fakeResult,
    accuracy: fakeAccuracy,
  });

  await newResult.save();
  res.json({ message: "File uploaded successfully", result: newResult });
});

// Result page route
app.get("/results", async (req, res) => {
  const results = await Result.find().sort({ date: -1 });
  res.json(results);
});

// Analysis route (used by AnalysisPage.jsx)
app.get("/analysis", async (req, res) => {
  try {
    const data = await Result.find();

    const total = data.length;
    const realCount = data.filter(r => r.result === "REAL").length;
    const fakeCount = data.filter(r => r.result === "FAKE").length;

    const avgAccuracy =
      total > 0 ? (data.reduce((sum, r) => sum + Number(r.accuracy), 0) / total).toFixed(2) : 0;

    res.json({
      total,
      realCount,
      fakeCount,
      avgAccuracy,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch analysis data", error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
