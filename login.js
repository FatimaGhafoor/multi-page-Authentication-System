// ─── STORAGE KEY CONSTANTS ────────
const STORAGE_KEYS = {
  USERS: "users",
  LOGGED_IN_USER: "loggedInUser",
};

// ─── DOM ELEMENTS ─────
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("loginEmail");
const passwordInput = document.getElementById("loginPassword");
const emailError = document.getElementById("loginEmailError");
const passwordError = document.getElementById("loginPasswordError");

// ─── STORAGE ──────
function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
}

// ─── VALIDATION ──────
function validateField(value, errorElement, message) {
  if (value === "") {
    errorElement.innerHTML = message;
    return false;
  }
  errorElement.innerHTML = "";
  return true;
}

// ─── SUBMIT HANDLER ──────
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const emailValue = emailInput.value.trim().toLowerCase();
  const passwordValue = passwordInput.value;
  let isValid = true;

  isValid =
    validateField(emailValue, emailError, "Email is required.") && isValid;
  isValid =
    validateField(passwordValue, passwordError, "Password is required.") &&
    isValid;

  if (!isValid) return;

  // Find user
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === emailValue);

  if (!user) {
    emailError.innerHTML = "No account found with this email.";
    return;
  }

  // Check password
  if (atob(user.password) !== passwordValue) {
    passwordError.innerHTML = "Incorrect password.";
    return;
  }

  // Save session — without password
  localStorage.setItem(
    STORAGE_KEYS.LOGGED_IN_USER,
    JSON.stringify({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    }),
  );

  window.location.href = "dashboard.html";
});
