import express from "express";
import userRourter from  "./routes/user.routes.js"

const app = express();

app.use(express.json());

app.use("/users", userRourter);

app.get("/", (req, res) => {
    res.send("Hello World");
});

export default app;
