import { db } from "./firebase.js";
import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


function renderProduct(product) {
  const container = document.getElementById("products");

   const safeProduct = {
    name: product.name,
    price: product.price,
    image: product.image,
    category: product.category,
    description: product.description
  };

  container.innerHTML += `
    <div class="product-card">
      <img src="${product.image || 'placeholder.jpg'}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="category">${product.category}</p>
      <p>${product.description || ""}</p>
      <strong>K${product.price}</strong>

      <div>
        <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
        <button onclick='addToWishlist(${JSON.stringify(product)})' class="heart">❤</button>
      
        </div>
    </div>
  `;
}

// wishlist
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(product) {
  if (!wishlist.find(p => p.name === product.name)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${product.name} added to your wishlist!`);
  } else {
    alert(`${product.name} is already in your wishlist.`);
  }
}


export async function loadAllProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";
  const snap = await getDocs(collection(db, "products"));
  console.log("FIREBASE PRODUCTS:", snap.size);

  snap.forEach(doc => {
    console.log("PRODUCT:", doc.data());
    renderProduct(doc.data());
  });
}

export async function loadCategory(category) {
  const container = document.getElementById("products");
  container.innerHTML = "";
  const q = query(collection(db, "products"), where("category", "==", category));
  const snap = await getDocs(q);
  snap.forEach(doc => renderProduct(doc.data()));
}

// Cart system
//let cart = JSON.parse(localStorage.getItem("cart")) || [];
export function addToCart(product) {

  // 🔥 always reload latest cart from storage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(p => p.name === product.name);

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    product.qty = 1;
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart`);

  if (window.renderCart) {
    window.renderCart();
  }

  if (window.updateCartCount) {
  window.updateCartCount();
}

}


// product.js


window.addToCart = addToCart;
window.addToWishlist = addToWishlist;

loadAllProducts();



