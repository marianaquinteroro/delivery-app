let historyStack = [];
let currentUser = null;
let store = null;

// Screens
const loginScreen = document.getElementById("loginScreen");
const dashboardScreen = document.getElementById("dashboardScreen");

// Buttons
const loginBtn = document.getElementById("loginBtn");
const toggleStoreBtn = document.getElementById("toggleStoreBtn");
const createProductBtn = document.getElementById("createProductBtn");
const backButtons = document.querySelectorAll(".backBtn");

// Screens array
const screens = [loginScreen, dashboardScreen];

// function to show a specific screen and hide the others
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


//  Login function
const login = async (user) => {
  const res = await fetch("http://localhost:8080/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  const data = await res.json();
  currentUser = data.admin;

  if (currentUser) {
    await loadStore();
    showScreen(dashboardScreen);
  }
};

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  login({ email, password });
});


// function to load store data
const loadStore = async () => {
  const res = await fetch("http://localhost:8080/api/stores");
  const data = await res.json();

  // control always first store
  store = data[0];

  renderStore();
};


// function to show the current store
const renderStore = () => {
  document.getElementById("storeName").innerText = store.name;
  document.getElementById("storeAddress").innerText = store.address;
  document.getElementById("storeStatus").innerText = store.isOpen
    ? "Open"
    : "Closed";

  renderProducts();
};


// function to toggle store status
toggleStoreBtn.addEventListener("click", () => {
  store.isOpen = !store.isOpen;
  renderStore();
});


// function to render products
const renderProducts = () => {
  const container = document.getElementById("productsContainer");

  if (!store.products || store.products.length === 0) {
    container.innerHTML = "<p>No products</p>";
    return;
  }

  container.innerHTML = store.products
    .map(
      (p) => `
      <div>
        <h4>${p.name}</h4>
        <p>${p.description}</p>
        <p>$${p.price}</p>
      </div>
    `
    )
    .join("");
};


// function to create a new product
createProductBtn.addEventListener("click", () => {
  const name = document.getElementById("productName").value;
  const description = document.getElementById("productDesc").value;
  const price = Number(document.getElementById("productPrice").value);

  if (!name || !price) {
    alert("Name and price required");
    return;
  }

  const newProduct = {
    id: "p" + store.products.length + 1,
    name,
    description,
    price,
    available: true,
  };

  if (!store.products) store.products = [];

  store.products.push(newProduct);

  renderProducts();
});