import { currentUser } from "./api.js";

// Validation helper
export function validateRegisterData(userData) {
  const errors = [];
  
  if (!userData.username || userData.username.trim().length < 3) {
    errors.push("Username must be at least 3 characters");
  }
  if (!userData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
    errors.push("Valid email is required");
  }
  if (!userData.password || userData.password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }
  if (!userData.role) {
    errors.push("Role is required");
  }
  
  return errors;
}

// UI toggle helpers
export function showRegisterForm() {
  document.querySelector("#registerSection").classList.remove("hidden");
  document.querySelector("#loginSection").classList.add("hidden");
  document.querySelector("#profileSection").classList.add("hidden");
}

export function showLoginForm() {
  document.querySelector("#registerSection").classList.add("hidden");
  document.querySelector("#loginSection").classList.remove("hidden");
  document.querySelector("#profileSection").classList.add("hidden");
}

export function showProfile() {
  document.querySelector("#registerSection").classList.add("hidden");
  document.querySelector("#loginSection").classList.add("hidden");
  document.querySelector("#profileSection").classList.remove("hidden");
}

// Profile loader
export async function loadUserProfile() {
  const userInfoDiv = document.querySelector("#userInfo");
  try {
    const response = await currentUser();
    const user = response?.data || {};

    const avatar = user?.avatar?.url || "https://via.placeholder.com/96";
    const username = user?.username || "Unknown";
    const email = user?.email || "";
    const role = user?.role || "USER";

    userInfoDiv.innerHTML = `
      <div class="flex flex-col items-center p-4">
        <img src="${avatar}" class="w-24 h-24 rounded-full border-2 border-indigo-400 mb-2">
        <h2 class="text-xl font-bold">Welcome, ${username}!</h2>
        <p class="text-gray-600">${email}</p>
        <span class="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded mt-2">Role: ${role}</span>
      </div>
    `;
  } catch (error) {
    console.error("Profile load failed:", error?.message || error);
    showLoginForm();
  }
}
