import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import adminRoutes from "./routes/adminRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Routes
app.use("/admin", adminRoutes);
app.use("/orders", orderRoutes);
app.use("/wallet", walletRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("API Running...");
});

// Server Start
app.listen(5000, () => {
    console.log("Server running on port 5000");
});