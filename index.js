import express from "express";
import cors from "cors";
import path from "path";

const PORT = 8080;
const __dirname = import.meta.dirname;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/", express.static(path.join(__dirname, "public")));

const users = [
  {
    id: "u1",
    name: "Ana García",
    email: "ana@email.com",
    password: "1234",
  },
  {
    id: "u2",
    name: "Carlos López",
    email: "carlos@email.com",
    password: "1234",
  },
];

const admins = [
  {
    id: "admin1",
    name: "Admin Store",
    email: "admin@store.com",
    password: "1234",
  },
  {
    id: "admin2",
    name: "Admin Store",
    email: "admin2@store.com",
    password: "1234",
  },
];
const deliveries = [
  {
    id: "delivery1",
    name: "Delivery Person",
    email: "delivery@email.com",
    password: "1234",
    orders: [],
  },
  {
    id: "delivery2",
    name: "Delivery Person",
    email: "delivery2@email.com",
    password: "1234",
    orders: [],
  },
];

const stores = [
  {
    id: "1",
    name: "Burger Palace",
    category: "Hamburguesas",
    rating: 4.5,
    isOpen: true,
    deliveryTime: "25-35 min",
    address: "Calle 10 #5-30",
    products: [
      {
        id: "p1",
        name: "Classic Burger",
        description: "The one and only classic cheeseburger",
        price: 18500,
        image: "🍔",
        available: true,
      },
      {
        id: "p2",
        name: "Double Bacon",
        description: "Double Bacon cheesburger",
        price: 24000,
        image: "🥓",
        available: true,
      },
    ],
  },
  {
    id: "2",
    name: "Pizza Bella",
    category: "Pizzas",
    rating: 4.8,
    isOpen: true,
    deliveryTime: "30-40 min",
    address: "Av. Principal #20-15",
    products: [
      {
        id: "p1",
        name: "Margherita",
        description: "Classic pizza with tomato, mozzarella and basil",
        price: 22000,
        image: "🍕",
        available: true,
      },
      {
        id: "p2",
        name: "Pepperoni",
        description: "Pepperoni pizza with extra cheese",
        price: 27000,
        image: "🍕",
        available: true,
      },
    ],
  },
];

// Login Endpoint
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (user) {
    res.json({
      success: true,
      user: { id: user.id, name: user.name },
    });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});

app.post("/api/store/login", (req, res) => {
  const { email, password } = req.body;
  const admin = admins.find(
    (u) => u.email === email && u.password === password,
  );
  if (admin) {
    res.json({
      success: true,
      admin: { id: admin.id, name: admin.name },
    });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});
app.post("/api/delivery/login", (req, res) => {
  const { email, password } = req.body;
  const deliveryPerson = deliveries.find(
    (u) => u.email === email && u.password === password,
  );
  if (deliveryPerson) {
    res.json({
      success: true,
      deliveryPerson: { id: deliveryPerson.id, name: deliveryPerson.name },
    });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});

// Home Endpoints
app.get("/api/stores", (req, res) => {
  res.json(stores);
});

// Orders Endpoints
let orders = [];

console.log(orders);

app.post("/api/orders", (req, res) => {
  const order = req.body;
  orders.push(order);
  res.json({ success: true, order });
  console.log(orders);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});
