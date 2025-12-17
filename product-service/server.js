const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());

let products = [
  { id: 1, name: "Buku Tulis", price: 7000 },
  { id: 2, name: "Pensil", price: 3000 }
];

app.get("/products", (req, res) => res.json(products));

app.post("/products", (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.status(201).json({ message: "Produk berhasil ditambahkan", data: newProduct });
});

app.listen(process.env.PORT, () => console.log(`Product Service on ${process.env.PORT}`));
