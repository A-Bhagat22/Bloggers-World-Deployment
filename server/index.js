import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // <-- ye zaroor hona chahiye

const app = express();

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// Routes
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🔥 Server is Started on port ${PORT}`);
});
import cors from "cors";
app.use(cors());
