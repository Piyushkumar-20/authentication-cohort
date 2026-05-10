import { registerUser, loginUser, logoutUser } from "./src/api.js";
import { showRegisterForm, showLoginForm, showProfile, loadUserProfile, validateRegisterData } from "./src/utils.js";

// Elements
const regForm = document.querySelector("#registerForm");
const regBtn = document.querySelector("#registerBtn");
const loginForm = document.querySelector("#loginForm");
const loginBtn = document.querySelector("#loginBtn");
const logoutBtn = document.querySelector("#logoutBtn");

// Attach toggle buttons (login/register links)
const toLoginBtn = document.querySelector("#toLoginBtn");
const toRegisterBtn = document.querySelector("#toRegisterBtn");
if (toLoginBtn) toLoginBtn.addEventListener("click", (e) => { e.preventDefault(); showLoginForm(); });
if (toRegisterBtn) toRegisterBtn.addEventListener("click", (e) => { e.preventDefault(); showRegisterForm(); });

// Register
regForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(regForm);
  const userData = Object.fromEntries(formData.entries());

  // Validate data first
  const validationErrors = validateRegisterData(userData);
  if (validationErrors.length > 0) {
    alert("Validation errors:\n" + validationErrors.join("\n"));
    return;
  }

  try {
    regBtn.innerText = "Registering...";
    regBtn.disabled = true;

    const response = await registerUser(userData);

    alert("Registration Successful! Please login.");
    console.log("Registration response:", response);

    showLoginForm();
  } catch (error) {
    alert("Registration error: " + (error?.message || error));
  } finally {
    regBtn.innerText = "Register";
    regBtn.disabled = false;
  }
});

// Login
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(loginForm);
  const loginData = Object.fromEntries(formData.entries());

  try {
    loginBtn.innerText = "Logging in...";
    loginBtn.disabled = true;

    const response = await loginUser(loginData);

    alert("Login Successful!");
    console.log("Login response:", response);

    await loadUserProfile();
    showProfile();
  } catch (error) {
    alert("Login error: " + (error?.message || error));
  } finally {
    loginBtn.innerText = "Login";
    loginBtn.disabled = false;
  }
});

// Logout
logoutBtn.addEventListener("click", async () => {
  try {
    logoutBtn.innerText = "Logging out...";
    logoutBtn.disabled = true;

    await logoutUser();

    localStorage.removeItem("accessToken");

    showLoginForm();
    alert("Logged out successfully");
  } catch (error) {
    alert("Logout failed: " + (error?.message || error));
  } finally {
    logoutBtn.innerText = "Logout";
    logoutBtn.disabled = false;
  }
});

// Init: show appropriate screen
function init() {
  const token = localStorage.getItem("accessToken");
  if (token) {
    // attempt to load profile; if it fails, user will be shown login
    loadUserProfile().then(() => showProfile()).catch(() => showLoginForm());
  } else {
    showRegisterForm();
  }
}

init();
