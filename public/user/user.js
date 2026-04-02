let historyStack = [];
let currentUser = null;
let stores = [];
let cart = [];
let orders = [];

const loginScreen = document.getElementById("loginScreen");
const loginBtn = document.getElementById("loginBtn");
const homeScreen = document.getElementById("homeScreen");
const storeDetailScreen = document.getElementById("storeDetailScreen");
const cartScreen = document.getElementById("cartScreen");
const cartBtn = document.getElementById("cartBtn");
const backButtons = document.querySelectorAll(".backBtn");
const ordersBtn = document.getElementById("ordersBtn");
const createOrderScreen = document.getElementById("createOrderScreen");
const ordersScreen = document.getElementById("ordersScreen");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");

// Function to show a specific screen and hide the others
const showScreen = (screenToShow) => {
  const screens = [
    loginScreen,
    homeScreen,
    storeDetailScreen,
    cartScreen,
    createOrderScreen,
    ordersScreen,
  ];

  screens.forEach((screen) => {
    if (screen && screen.style.display === "block") {
      historyStack.push(screen);
    }
    if (screen) screen.style.display = "none";
  });

  screenToShow.style.display = "block";
};

// Function to go back to the previous screen
const goBack = () => {
  const previous = historyStack.pop();
  if (!previous) return;

  const screens = [
    loginScreen,
    homeScreen,
    storeDetailScreen,
    cartScreen,
    createOrderScreen,
    ordersScreen,
  ];

  screens.forEach((screen) => {
    if (screen) screen.style.display = "none";
  });

  previous.style.display = "block";
};

backButtons.forEach((btn) => {
  btn.addEventListener("click", goBack);
});

// Login function
const login = async (user) => {
  const res = await fetch("http://localhost:8080/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  const data = await res.json();
  currentUser = data.user;

  console.log(currentUser);
  if (currentUser) {
    showScreen(homeScreen);
    getStores();
  }
};

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  login({ email, password });
});

// Function to show order creation screen
const showCreateOrder = () => {
  showScreen(createOrderScreen);

  const orderSummary = document.getElementById("orderSummary");


  orderSummary.innerHTML = `
    ${cart
      .map(
        (item) => `
        <div>
          <p>${item.name} - $${item.price}</p>
        </div>
      `,
      )
      .join("")}

  `;
};

//  Function to render cart items
const renderCart = () => {
  const cartContent = document.getElementById("cartContent");
  if (!cartContent) return;

  if (cart.length === 0) {
    cartContent.innerHTML = "<p>Your cart is empty</p>";
    return;
  }


  cartContent.innerHTML = `
    ${cart
      .map(
        (item) => `
        <div class="cart-item">
          <h3>${item.name}</h3>
          <p>Price: $${item.price}</p>
        </div>
      `,
      )
      .join("")}

    <button id="createOrderBtn">Create Order</button>
  `;

  document.getElementById("createOrderBtn").addEventListener("click", () => {
    showCreateOrder();
  });
};

// Show cart when click on cart button
cartBtn.addEventListener("click", () => {
  showScreen(cartScreen);
  renderCart();
});

// Function to add product to cart
const addToCart = (product) => {
  cart.push(product);
  console.log("Cart:", cart);
};

// Show detail of store when click on "View More"
const showStoreDetails = (store) => {
  if (store) {
    showScreen(storeDetailScreen);

    const storeDetailContainer = document.getElementById(
      "storeDetailContainer",
    );

    storeDetailContainer.innerHTML = `
      <h2>${store.name}</h2> 
      <div>
        ${store.products
          .map(
            (product) => `
              <div class="product-card">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p>Price: $${product.price}</p>
                <button class="addToCartBtn">Add to Cart</button>
              </div>
            `,
          )
          .join("")}
      </div>
    `;

    const buttons = document.querySelectorAll(".addToCartBtn");

    buttons.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        addToCart(store.products[index]);
      });
    });
  }
};
const getStores = async () => {
  const res = await fetch("http://localhost:8080/api/stores");
  const data = await res.json();
  stores = data;

  const storesContainer = document.getElementById("storesGrid");
  if (!storesContainer) return;

  storesContainer.innerHTML = stores
    .map(
      (store) => `
      <div class="store-card">
        <h3>${store.name}</h3>
        <p>${store.category}</p>
        <p>Rating: ${store.rating}</p>
        <button class="showStoreDetailBtn">
          View More
        </button>
      </div>
    `,
    )
    .join("");

  const buttons = document.querySelectorAll(".showStoreDetailBtn");

  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      showStoreDetails(stores[index]);
    });
  });

  console.log(stores);
};

const renderOrders = () => {
  const container = document.getElementById("ordersContainer");
  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = "<p>No orders yet</p>";
    return;
  }

  container.innerHTML = orders
    .map(
      (order) => `
      <div class="order-card">
        <h3>Order #${order.id}</h3>
        <p>Payment: ${order.paymentMethod}</p>
        <p>Address: ${order.address}</p>

        <div>
          ${order.items.map((item) => `<p>- ${item.name}</p>`).join("")}
        </div>
      </div>
    `,
    )
    .join("");
};

// Show orders when click on orders button
ordersBtn.addEventListener("click", () => {
  showScreen(ordersScreen);
  renderOrders();
});

confirmOrderBtn.addEventListener("click", async() => {
  const paymentMethod = document.getElementById("paymentMethod").value;
  const address = document.getElementById("addressInput").value;

  if (!address) {
    alert("Please enter an address");
    return;
  }


  const newOrder = {
    id : Date.now(),
    items: [...cart],
    paymentMethod,
    address,
  };

  orders.push(newOrder);

  const res = await fetch("http://localhost:8080/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newOrder),
  });
  const data = await res.json();
  console.log(data);
  

  // limpiar carrito
  cart = [];

  alert("Order created!");

  showScreen(homeScreen);
});
