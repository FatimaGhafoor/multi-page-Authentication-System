// ─── DOM ELEMENTS ─────
const form = document.getElementById("form");
const firstName = document.getElementById("firstname");
const lastName = document.getElementById("lastname");
const email = document.getElementById("email");
const password = document.getElementById("password");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// ─── STORAGE ────
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// ─── VALIDATORS ────
function validateName(input, errorElement) {
  const value = input.value.trim();
  const nameRegex = /^[A-Za-z\s-]+$/;

  if (value === "") {
    errorElement.innerHTML = "This field is required.";
    return false;
  } else if (value.length < 3) {
    errorElement.innerHTML = "Your name requires minimum 3 characters.";
    return false;
  } else if (!nameRegex.test(value)) {
    errorElement.innerHTML = "Only alphabetic characters are allowed.";
    return false;
  }

  errorElement.innerHTML = "";
  return true;
}

function validateEmail(input, errorElement) {
  const value = input.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    errorElement.innerHTML = "This field is required.";
    return false;
  } else if (!emailPattern.test(value)) {
    errorElement.innerHTML = "Please enter a valid email address.";
    return false;
  }

  errorElement.innerHTML = "";
  return true;
}

function validatePassword(input, errorElement) {
  const value = input.value.trim();
  const errors = [];

  if (value === "") {
    errorElement.innerHTML = "This field is required.";
    return false;
  }

  if (value.length < 8) errors.push("At least 8 characters long.");
  if (!/[A-Z]/.test(value)) errors.push("At least one uppercase letter.");
  if (!/[a-z]/.test(value)) errors.push("At least one lowercase letter.");
  if (!/\d/.test(value)) errors.push("At least one number.");
  if (!/[@$!%*?&]/.test(value))
    errors.push("At least one special character (@$!%*?&).");

  if (errors.length > 0) {
    errorElement.innerHTML = errors.join("<br>");
    return false;
  }

  errorElement.innerHTML = "";
  return true;
}

// ─── SUBMIT HANDLER ────
form.addEventListener("submit", function (event) {
  let isValid = true;

  isValid = validateName(firstName, firstNameError) && isValid;
  isValid = validateName(lastName, lastNameError) && isValid;
  isValid = validateEmail(email, emailError) && isValid;
  isValid = validatePassword(password, passwordError) && isValid;

  if (!isValid) {
    event.preventDefault();
    return;
  }

  // Duplicate email check
  const users = getUsers();
  const emailValue = email.value.trim().toLowerCase();
  const existingUser = users.find(
    (user) => user.email.toLowerCase() === emailValue,
  );

  if (existingUser) {
    emailError.innerHTML = "Email already exists.";
    event.preventDefault();
    return;
  }

  // Save new user
  const newUser = {
    id: Date.now(),
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    email: email.value.trim(),
    password: btoa(password.value),
  };

  users.push(newUser);
  saveUsers(users);

  window.location.href = "login.html";
  alert("User saved successfully!");
  form.reset();
});
