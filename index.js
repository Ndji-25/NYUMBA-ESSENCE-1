import { auth } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getUserRole } from "./firebase.js";

const adminLink = document.getElementById("adminLink");
adminLink.style.display = "none";

onAuthStateChanged(auth, async user => {
  if (!user) return;

  const role = await getUserRole(user.uid);
  if (role === "admin") {
    adminLink.style.display = "block";
  }
  const searchToggle = document.getElementById("searchToggle");
const searchInput = document.getElementById("searchInput");

searchToggle.addEventListener("click", () => {
  searchInput.classList.toggle("active");
  if (searchInput.classList.contains("active")) {
    searchInput.focus();
  }
});

/* Close when clicking outside */
document.addEventListener("click", (e) => {
  if (!e.target.closest(".top-actions")) {
    searchInput.classList.remove("active");
  }
});

/* Close on ESC */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchInput.classList.remove("active");
  }
});

});
