import express from "express";
import userRourter from  "./routes/user.routes.js"
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.use("/users", userRourter);

app.get("/", (req, res) => {
    res.send("Hello World");
});

export default app;
