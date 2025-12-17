const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
const { v4: uuidv4 } = require("uuid"); // untuk buat ID unik
dotenv.config();

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // 🔹 Ambil data produk dari Product Service
    const productRes = await axios.get(`http://localhost:5001/products`);
    const product = productRes.data.find(p => p.id == productId);

    if (!product) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    const price = product.price;
    const total = price * quantity;

    // 🔹 Buat data order baru
    const order = {
      id: uuidv4(),
      userId: "unknown",
      productId,
      quantity,
      notes: null,
      price,
      status: "CREATED",
      total,
      createdAt: new Date(),
      updatedAt: new Date(),
      verifiedBy: "unknown"
    };

    // 🔹 Kirim notifikasi ke Notification Service
    await axios.post("http://localhost:5003/notifications", {
      message: `Order ${order.id} sukses dibuat untuk produk ${product.name}!`
    });

    // 🔹 Kirim respon ke Gateway
    res.status(201).json(order);
  } catch (error) {
    console.error("Gagal membuat order:", error.message);
    res.status(500).json({ message: "Gagal membuat order", error: error.message });
  }
});

app.listen(process.env.PORT, () => 
  console.log(`Order Service on ${process.env.PORT}`)
);
