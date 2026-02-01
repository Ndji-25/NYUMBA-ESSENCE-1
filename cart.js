import { db } from "./firebase.js";
import { collection, addDoc, serverTimestamp } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    container.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>K${item.price}</span>
      </div>
    `;
    total += item.price;
  });

  document.getElementById("cart-total").innerText = total;

  const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
 // checkoutBtn.addEventListener("click", checkout);
}

}

async function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  try {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    await addDoc(collection(db, "orders"), {
      items: cart,
      total: total,
      status: "pending",
      createdAt: serverTimestamp()
    });

    // clear cart
    cart = [];
    localStorage.removeItem("cart");
    renderCart();

    alert("Order placed successfully!");
  } catch (error) {
    console.error("Checkout error:", error);
    alert("Checkout failed");
  }
}


// Call this whenever you add to cart
function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();
