const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());

let notifications = [];

app.post("/notifications", (req, res) => {
  notifications.push(req.body);
  res.status(201).json({ message: "Notifikasi diterima", total: notifications.length });
});

app.get("/notifications", (req, res) => {
  res.json(notifications);
});

app.listen(process.env.PORT, () => console.log(`Notification Service on ${process.env.PORT}`));
