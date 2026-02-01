import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { onAuthStateChanged } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

console.log("login.js loaded ✅");
alert("login.js loaded");

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");

  if (!loginForm) {
    alert("Login form not found");
    return;
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    alert("Sign in clicked ✅"); // <-- YOU WILL SEE THIS

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful");
      window.location.href = "admin.html";
    } catch (err) {
      alert(err.message);
    }
  });
});

//onAuthStateChanged(auth, (user) => {
  //if (user) {
    //window.location.href = "admin.html";
  //}
//});

