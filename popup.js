// popup.js

const overlay = document.getElementById("signup-overlay");
const closeBtn = document.getElementById("closeSignup");
const skipBtn = document.getElementById("skipSignup");

// Show popup after 3 seconds (once per session)
setTimeout(() => {
  if (!sessionStorage.getItem("signupPopupShown")) {
    overlay.classList.remove("hidden");
    sessionStorage.setItem("signupPopupShown", "true");
  }
}, 3000);

// Close popup
function closePopup() {
  overlay.classList.add("hidden");
}

closeBtn.addEventListener("click", closePopup);
skipBtn.addEventListener("click", closePopup);

// Close when clicking outside the card
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closePopup();
});
