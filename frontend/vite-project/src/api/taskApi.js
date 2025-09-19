import axios from "axios";

const BASE_URL = "http://localhost:5000/api/tasks";

const getConfig = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

// CORRECT: Get tasks by project ID
export const getTasks = (projectId) => {
  return axios.get(`${BASE_URL}/${projectId}`, getConfig());
};

// CORRECT: Create a new task
export const createTask = (data) => axios.post(BASE_URL, data, getConfig());

// CORRECT: Update a task by ID
export const updateTask = (id, data) => {
  return axios.put(`${BASE_URL}/${id}`, data, getConfig());
};

// CORRECT: Delete a task by ID
export const deleteTask = (id) => {
  return axios.delete(`${BASE_URL}/${id}`, getConfig());
};