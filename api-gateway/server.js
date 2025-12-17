const express = require("express");
const axios = require("axios");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());

// Middleware verifikasi token
app.use((req, res, next) => {
  if (req.path.startsWith("/auth")) return next();
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "Authorization Bearer <token> wajib" });
  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Token tidak valid" });
  }
});

// Proxy ke Auth Service
app.post("/auth/login", async (req, res) => {
  const result = await axios.post("http://localhost:4001/login", req.body);
  res.json(result.data);
});
app.get("/auth/verify", async (req, res) => {
  try {
    const token = req.headers.authorization;
    const result = await axios.get("http://localhost:4001/verify", { headers: { authorization: token } });
    res.json(result.data);
  } catch (err) {
    res.status(401).json({ message: "Token tidak valid atau habis" });
  }
});

// Proxy ke Product Service
app.get("/api/products", async (req, res) => {
  const result = await axios.get("http://localhost:5001/products");
  res.json(result.data);
});
app.post("/api/products", async (req, res) => {
  const result = await axios.post("http://localhost:5001/products", req.body);
  res.json(result.data);
});

// Proxy ke Order & Notification
app.post("/api/orders", async (req, res) => {
  const result = await axios.post("http://localhost:5002/orders", req.body);
  res.json(result.data);
});
app.get("/api/notifications", async (req, res) => {
  const result = await axios.get("http://localhost:5003/notifications");
  res.json(result.data);
});

app.listen(process.env.PORT, () => console.log(`API Gateway running on port ${process.env.PORT}`));
