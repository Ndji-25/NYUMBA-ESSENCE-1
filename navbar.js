import { auth, getUserRole } from './firebase.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const loginLink = document.getElementById("login-link");
const signupLink = document.getElementById("signup-link");
const logoutLink = document.getElementById("logout-link");
const adminLink = document.getElementById("admin-link");
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

onAuthStateChanged(auth, async user => {
  if (user) {
    loginLink.style.display = "none";
    signupLink.style.display = "none";
    logoutLink.style.display = "inline";

    const role = await getUserRole(user.uid);
    if (role === "admin") adminLink.style.display = "inline";
  } else {
    loginLink.style.display = "inline";
    signupLink.style.display = "inline";
    logoutLink.style.display = "none";
    adminLink.style.display = "none";
  }
});


logoutLink.addEventListener("click", async () => {
  await signOut(auth);
  location.reload();
});
