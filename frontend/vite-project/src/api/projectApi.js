import axios from "axios";

const BASE_URL = "http://localhost:5000/api/projects";

const getConfig = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

// CORRECT: Get all projects for a workspace
export const getAllProjects = (workspaceId) => {
  if (!workspaceId) throw new Error("Workspace ID is required");
  return axios.get(`${BASE_URL}/workspace/${workspaceId}`, getConfig());
};

// CORRECT: Get a single project by ID
export const getProject = (id) => {
  if (!id) throw new Error("Project ID is required");
  return axios.get(`${BASE_URL}/${id}`, getConfig());
};

// CORRECT: Create a new project
export const createProject = (data) => axios.post(BASE_URL, data, getConfig());

// CORRECT: Update a project by ID
export const updateProject = (id, data) => {
  if (!id) throw new Error("Project ID is required");
  return axios.put(`${BASE_URL}/${id}`, data, getConfig());
};

// CORRECT: Delete a project by ID
export const deleteProject = (id) => {
  if (!id) throw new Error("Project ID is required");
  return axios.delete(`${BASE_URL}/${id}`, getConfig());
};