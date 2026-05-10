const getToken = () => localStorage.getItem("accessToken");

export async function registerUser(userData) {
  try {
    console.log("📤 Sending registration data:", userData);
    
    const response = await fetch("https://api.freeapi.app/api/v1/users/register", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await response.json();
    console.log("📥 API Response:", result);

    if (!response.ok) {
      throw new Error(result?.message || "Registration Failed");
    }

    return result;
  } catch (error) {
    console.error("registerUser error:", error?.message || error);
    throw error;
  }
}

export async function loginUser(credentials) {
  try {
    const response = await fetch("https://api.freeapi.app/api/v1/users/login", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result?.message || "Login Failed");
    }

    if (result?.data?.accessToken) {
      localStorage.setItem("accessToken", result.data.accessToken);
    }

    return result;
  } catch (error) {
    console.error("loginUser:", error?.message || error);
    throw error;
  }
}

export async function logoutUser() {
  try {
    const token = getToken();
    const response = await fetch("https://api.freeapi.app/api/v1/users/logout", {
      method: "POST",
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result?.message || "Logout Failed");
    }

    localStorage.removeItem("accessToken");
    return result;
  } catch (error) {
    console.error("logoutUser:", error?.message || error);
    throw error;
  }
}

export async function currentUser() {
  try {
    const token = getToken();
    const response = await fetch("https://api.freeapi.app/api/v1/users/current-user", {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result?.message || "Fetching current-user Failed");
    }

    return result;
  } catch (error) {
    console.error("currentUser:", error?.message || error);
    throw error;
  }
}
