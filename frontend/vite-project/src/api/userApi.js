import axios from "axios";
const BASE_URL = "http://localhost:5000/api/users";

const config = {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
};

export const getAllUsers = () => axios.get(BASE_URL, config);
export const getUser = (id) => axios.get(`${BASE_URL}/${id}`, config);
export const updateUser = (id, data) => axios.put(`${BASE_URL}/${id}`, data, config);
export const deleteUser = (id) => axios.delete(`${BASE_URL}/${id}`, config);
