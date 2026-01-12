import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

// Set or clear JWT token
export const setToken = (token) => {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

export const clearToken = () => {
  delete api.defaults.headers.common["Authorization"];
};

// Central request handler
const handleRequest = async (promise) => {
  try {
    const res = await promise;
    return res.data;
  } catch (err) {
    if (err.response) {
      const data = err.response.data;
      let msg = "Request failed";

      if (typeof data === "string") msg = data;
      else if (data?.message) msg = data.message;
      else if (data?.error) msg = data.error;

      throw new Error(msg);
    } else if (err.request) {
      throw new Error("No response from server. Is backend running?");
    } else {
      throw new Error(err.message || "Unknown error");
    }
  }
};

// ---------- Auth ----------
export const login = (email, password) =>
  handleRequest(api.post("/auth/login", { email, password }));

export const register = (email, password) =>
  handleRequest(api.post("/auth/register", { email, password }));

// ---------- Notes ----------
export const getNotes = () => handleRequest(api.get("/notes"));

export const addNote = (content) =>
  handleRequest(api.post("/notes", { content }));

export const updateNote = (id, content) =>
  handleRequest(api.put(`/notes/${id}`, { content }));

export const deleteNote = (id) =>
  handleRequest(api.delete(`/notes/${id}`));

// ✅ Corrected favorite endpoint
export const toggleFavorite = (id) =>
  handleRequest(api.put(`/notes/${id}/favorite`));
