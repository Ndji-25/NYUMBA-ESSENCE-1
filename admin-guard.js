import { auth, getUserRole } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

onAuthStateChanged(auth, async user => {
  if (!user) location.href = "login.html";
  const role = await getUserRole(user.uid);
  if (role !== "admin") location.href = "index.html";
});
