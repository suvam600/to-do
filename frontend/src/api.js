const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getStoredAuth = () => {
  const token = localStorage.getItem("todo_token");
  const userRaw = localStorage.getItem("todo_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  return { token, user };
};

export const saveAuth = ({ token, user }) => {
  localStorage.setItem("todo_token", token);
  localStorage.setItem("todo_user", JSON.stringify(user));
};

export const clearAuth = () => {
  localStorage.removeItem("todo_token");
  localStorage.removeItem("todo_user");
};

export const apiRequest = async (endpoint, options = {}) => {
  const { token } = getStoredAuth();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};
