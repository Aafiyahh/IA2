/* ===============================
   Blossom Beauty - Unified Script
   =============================== */

/* ----- Cart Helpers ----- */
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "{}");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(name, price, qty = 1) {
  const cart = getCart();
  if (!cart[name]) {
    cart[name] = { price, quantity: 0 };
  }
  cart[name].quantity += qty;
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCartCount();
}

/* ----- Cart Count in Navbar ----- */
function updateCartCount() {
  const cart = getCart();
  let total = 0;
  Object.values(cart).forEach(item => total += item.quantity);
  document.querySelectorAll("#cart-count").forEach(span => {
    span.textContent = total;
  });
}

/* ----- Logout Button ----- */
function setupLogout() {
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("username");
      localStorage.removeItem("password");
      alert("You have been logged out.");
      window.location.href = "login.html";
    });
  }
}

/* ----- Require Login on Pages ----- */
function requireLogin() {
  const user = localStorage.getItem("username");
  if (!user) {
    alert("Please log in to access this page.");
    window.location.href = "login.html";
  }
}

/* ----- Cart Rendering (for cart.html) ----- */
function renderCartPage() {
  const cartDiv = document.getElementById("cart-items");
  const totalDiv = document.getElementById("cart-total");
  if (!cartDiv) return;

  const cart = getCart();
  const names = Object.keys(cart);
  if (names.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty 💜</p>";
    totalDiv.textContent = "";
    return;
  }

  let total = 0;
  let html = "";
  names.forEach(name => {
    const item = cart[name];
    const subtotal = item.price * item.quantity;
    total += subtotal;
    html += `<p>${item.quantity} × ${name} — <strong>JMD ${subtotal.toFixed(2)}</strong></p>`;
  });

  cartDiv.innerHTML = html;
  totalDiv.textContent = `Total: JMD ${total.toFixed(2)}`;
}

/* ----- Initialize Everything ----- */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  setupLogout();
  if (window.location.pathname.includes("cart.html")) renderCartPage();
});
