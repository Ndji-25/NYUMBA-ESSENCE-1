import { auth, getUserRole } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { db } from "./firebase.js";
import { collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let adminReadyResolve;
const adminReady = new Promise(resolve => {
  adminReadyResolve = resolve;
});

let isAdmin = false;


onAuthStateChanged(auth, async (user) => {
  if (!user) {
    // wait — do NOT redirect yet
    return;
  }

  const role = await getUserRole(user.uid);

  if (role !== "admin") {
    alert("Admins only");
    window.location.href = "index.html";
  } else {
    isAdmin = true;
    adminReadyResolve();
    console.log("Admin authenticated");
  }
});

window.addProduct = async function () {
  await adminReady;
 // alert("Button clicked"); // 👈 ADD THIS LINE

   if (!isAdmin) {
    alert("Checking admin permission… please wait 2 seconds and try again.");
    return;
  }
  
  const name = document.getElementById("pname").value.trim();
  const price = Number(document.getElementById("pprice").value);
  const stock = Number(document.getElementById("pstock").value);
  const category = document.getElementById("pcategory").value.trim();
  const image = document.getElementById("pimage").value.trim();
  const description = document.getElementById("pdesc").value.trim();

  if (!name || !price || !category) {
    alert("Name, price, and category are required");
    return;
  }

  try {
    await addDoc(collection(db, "products"), {
      name,
      price,
      stock,
      category,
      image,
      description,
      createdAt: new Date()
    });

    alert("Product added successfully ✅");

    // clear form
    document.getElementById("pname").value = "";
    document.getElementById("pprice").value = "";
    document.getElementById("pstock").value = "";
    document.getElementById("pcategory").value = "";
    document.getElementById("pimage").value = "";
    document.getElementById("pdesc").value = "";

  } catch (err) {
    console.error("Add product error:", err);
    alert("Failed to add product");
  }
};

