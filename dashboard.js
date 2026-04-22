// ─── CONSTANTS ───────
const STORAGE_KEYS = {
  USERS: "users",
  LOGGED_IN_USER: "loggedInUser",
};

// ─── DOM ELEMENTS ─────────
const tableBody = document.getElementById("userTableBody");

// ─── HELPERS ───
function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGGED_IN_USER));
}

// Sanitize user input before rendering — prevents XSS
function escapeHTML(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ─── RENDER ────
function renderUsers() {
  const users = getUsers();
  tableBody.innerHTML = "";

  if (users.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5">No users found.</td>
      </tr>`;
    return;
  }

  users.forEach((user) => {
    const row = document.createElement("tr");

    //  Safe HTML — escaped before rendering
    row.innerHTML = `
      <td>${escapeHTML(String(user.id))}</td>
      <td>${escapeHTML(user.firstName)}</td>
      <td>${escapeHTML(user.lastName)}</td>
      <td>${escapeHTML(user.email)}</td>
    `;

    // Clean event binding — no inline onclick
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteUser(user.id));

    const actionTd = document.createElement("td");
    actionTd.appendChild(deleteBtn);
    row.appendChild(actionTd);

    tableBody.appendChild(row);
  });
}

// ─── DELETE ─────
function deleteUser(id) {
  if (!confirm("Are you sure you want to delete this user?")) return;

  //  Prevent self-deletion
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === id) {
    alert("You cannot delete your own account while logged in.");
    return;
  }

  const updated = getUsers().filter((user) => user.id !== id);
  saveUsers(updated);
  renderUsers();
}

// ─── AUTH GUARD ──────
const currentUser = getCurrentUser();

if (!currentUser) {
  window.location.href = "login.html";
} else {
  renderUsers();
}

// ─── LOGOUT ────
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.LOGGED_IN_USER);
  window.location.href = "login.html";
});
