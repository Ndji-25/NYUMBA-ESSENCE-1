import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async e => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const firstName = document.getElementById("first-name").value;
  const lastName = document.getElementById("last-name").value;
  const title = document.getElementById("title").value;
  const mobile = document.getElementById("mobile").value;

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
   await setDoc(doc(db, "users", cred.user.uid), {
      email,
      firstName,
      lastName,
      title,
      mobile,
      role: "user",
      createdAt: new Date()
    });

    alert("Account created successfully ✅");

    window.location.href = "index.html";

  } catch (err) {
    alert(err.message);
  }
});