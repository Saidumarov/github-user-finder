import axios from "axios";

// API Configuration
const api = axios.create({
  baseURL: "https://api.github.com",
  headers: { Accept: "application/vnd.github.v3+json" },
});

// API Functions
export const getUserData = (username) => api.get(`/users/${username}`);
export const getUserRepos = (username, params = {}) =>
  api.get(`/users/${username}/repos`, { params });
