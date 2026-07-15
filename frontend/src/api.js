import axios from 'axios';

// Fallback to local port 5000 to ensure connectivity even if proxies aren't active
const API = axios.create({
  baseURL: 'http://localhost:5000/api/students',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStudents = async (search = '') => {
  const response = await API.get(`?search=${search}`);
  return response.data;
};

export const getStudentById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data;
};

export const createStudent = async (studentData) => {
  const response = await API.post('/', studentData);
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await API.put(`/${id}`, studentData);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};

export default API;
