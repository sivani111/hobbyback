import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import hobbyroute from "./routes/hobbyroute.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/hobby", hobbyroute);
// .connect("mongodb://localhost:27017/hobbydb")
// .connect("mongodb://username:password@localhost:27017/")
// .connect("mongodb://admin:sivani@localhost:27017/grietdb?authSource=admin")
// Configuration
const PORT = process.env.PORT || 8080;
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mydb";
// Welcome route
app.get("/", (req, res) => {
  res.send("Hobby API is running! Access data at /api/hobby/showhobby");
});
// Database Connection
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error connecting to MongoDB:", err.message);
  });

