import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "./prisma.js";
import authRoutes from "./routes/authRoutes.js";
import dataRoutes from "./routes/dataRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/data", dataRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("HerSpace backend is running!");
});

// Database connection test
app.get("/db-test", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.send("HerSpace database connected successfully! 🎉");
  } catch (error) {
    console.error(error);
    res.status(500).send("Database connection failed.");
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`HerSpace server running on port ${PORT}`);
});
