import axios from "axios";

const API_URL = "http://localhost:5000";

export const checkStatus = () => {
    return axios.get(`${API_URL}/`);
};

export const addTaskToDB = (newTask) => {
    return axios.post(`${API_URL}/tasks`, newTask);
};

export const fetchAllTasks = () => {
    return axios.get(`${API_URL}/tasks`);
};

export const fetchTaskById = (id) => {
    return axios.get(`${API_URL}/tasks/${id}`);
};

export const deleteTaskToDB = (id) => {
    return axios.delete(`${API_URL}/tasks/${id}`);
};

export const updateTaskInDB = (id, updatedTask) => {
    return axios.put(`${API_URL}/tasks/${id}`, updatedTask);
};