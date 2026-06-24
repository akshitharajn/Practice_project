const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let products = [
  { id: 1, title: "Laptop" },
  { id: 2, title: "Phone" },
  { id: 3, title: "Headphones" },
  { id: 4, title: "Keyboard" },
  { id: 5, title: "Monitor" },
];

// GET - get all users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST - add new user
app.post("/users", (req, res) => {
  console.log("Request body:", req.body);
  const user = { id: Date.now(), name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});

// PUT - update user
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.name = req.body.name;
  res.json(user);
});

// DELETE - delete user
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ message: "User deleted" });
});

// GET - get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// POST - add new product
app.post("/products", (req, res) => {
  console.log("Request body:", req.body);
  const product = { id: Date.now(), title: req.body.title };
  products.push(product);
  res.status(201).json(product);
});

// PUT - update product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  product.title = req.body.title;
  res.json(product);
});

// DELETE - delete product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: "Product deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
 