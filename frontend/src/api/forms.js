import axios from "axios";

const BASE_URL = "http://localhost:8000"; // Replace with your backend URL

export const getForms = async () => {
  const res = await axios.get(`${BASE_URL}/forms`);
  return res.data;
};

export const addForm = async (form) => {
  const res = await axios.post(`${BASE_URL}/forms`, form);
  return res.data;
};
