let historyStack = [];
let currentUser = null;
let orders = [];
let acceptedOrders = [];

// Screens
const loginScreen = document.getElementById("loginScreen");
const ordersScreen = document.getElementById("ordersScreen");
const orderDetailScreen = document.getElementById("orderDetailScreen");
const acceptedOrdersScreen = document.getElementById(
  "acceptedOrdersScreen"
);

// Buttons
const loginBtn = document.getElementById("loginBtn");
const backButtons = document.querySelectorAll(".backBtn");
const acceptedOrdersBtn = document.getElementById("acceptedOrdersBtn");

// Screens array
const screens = [
  loginScreen,
  ordersScreen,
  orderDetailScreen,
  acceptedOrdersScreen,
];

// Navigation
const showScreen = (screenToShow) => {
  screens.forEach((screen) => {
    if (screen && screen.style.display === "block") {
      historyStack.push(screen);
    }
    if (screen) screen.style.display = "none";
  });

  screenToShow.style.display = "block";
};

const goBack = () => {
  const previous = historyStack.pop();
  if (!previous) return;

  screens.forEach((screen) => (screen.style.display = "none"));
  previous.style.display = "block";
};

backButtons.forEach((btn) => btn.addEventListener("click", goBack));

// LOGIN
const login = async (user) => {
  const res = await fetch("http://localhost:8080/api/delivery/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  const data = await res.json();
currentUser = data.deliveryPerson;

  if (currentUser) {
    await getOrders();
    showScreen(ordersScreen);
  }
};

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  console.log({email, password});
  
  login({ email, password });
});

// function to get orders from backend (index.js)
const getOrders = async () => {
  try {
    const res = await fetch("http://localhost:8080/api/orders");
    const data = await res.json();

    // opcional: solo pendientes
    orders = data.filter((order) => order.status !== "accepted");

    renderOrders();
  } catch (error) {
    console.error("Error fetching orders:", error);
  }
};

//  function to list orders
const renderOrders = () => {
  const container = document.getElementById("ordersContainer");

  if (!orders || orders.length === 0) {
    container.innerHTML = "<p>No orders available</p>";
    return;
  }

  container.innerHTML = orders
    .map(
      (order) => `
      <div class="order-card">
        <h3>Order #${order.id}</h3>
        <p>Address: ${order.address}</p>
        <button class="viewOrderBtn">View</button>
      </div>
    `
    )
    .join("");

  const buttons = document.querySelectorAll(".viewOrderBtn");

  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      showOrderDetail(orders[index]);
    });
  });
};

// function to show order detail
const showOrderDetail = (order) => {
  showScreen(orderDetailScreen);

  const container = document.getElementById("orderDetailContainer");

  container.innerHTML = `
    <h2>Order #${order.id}</h2>
    <p>Address: ${order.address}</p>

    <h3>Items</h3>
    ${
      order.items
        ? order.items
            .map((i) => `<p>- ${i.name || i}</p>`)
            .join("")
        : "<p>No items</p>"
    }

    <button id="acceptOrderBtn">Accept Order</button>
  `;

  document
    .getElementById("acceptOrderBtn")
    .addEventListener("click", () => {
      acceptOrder(order);
    });
};

// function to accept order
const acceptOrder = (order) => {
  acceptedOrders.push(order);

  // quitar de disponibles
  orders = orders.filter((o) => o.id !== order.id);

  alert("Order accepted!");

  showScreen(ordersScreen);
  renderOrders();
};

// function to render accepted orders
acceptedOrdersBtn.addEventListener("click", () => {
  showScreen(acceptedOrdersScreen);
  renderAcceptedOrders();
});

const renderAcceptedOrders = () => {
  const container = document.getElementById("acceptedOrdersContainer");

  if (acceptedOrders.length === 0) {
    container.innerHTML = "<p>No accepted orders</p>";
    return;
  }

  container.innerHTML = acceptedOrders
    .map(
      (order) => `
      <div>
        <h3>Order #${order.id}</h3>
        <p>${order.address}</p>
      </div>
    `
    )
    .join("");
};