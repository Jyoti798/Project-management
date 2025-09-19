import axios from "axios";

const BASE_URL = "http://localhost:5000/api/workspaces";

const getConfig = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

// CORRECT: Get all workspaces
export const getWorkspaces = () => {
  return axios.get(BASE_URL, getConfig());
};

// CORRECT: Create a new workspace
export const createWorkspace = (data) => axios.post(BASE_URL, data, getConfig());

// CORRECT: Update a workspace by ID
export const updateWorkspace = (id, data) => {
  return axios.put(`${BASE_URL}/${id}`, data, getConfig());
};

// CORRECT: Delete a workspace by ID
export const deleteWorkspace = (id) => {
  return axios.delete(`${BASE_URL}/${id}`, getConfig());
};