import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import noteRoutes from "./routes/note.route.js"

const app = express();
dotenv.config();
const port = process.env.PORT || 4002;

// Database Connection Code
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("connected to MongoDB");
    } catch (error) {
        console.log("Error connecting to MongoDB", error);
        process.exit(1);
    }
};

connectDB();

// Routing Middleware
app.use(express.json());
app.use(cors({ origin: "https://notetaking-app-1.onrender.com" }));
app.use("/api/v1/noteapp", noteRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});