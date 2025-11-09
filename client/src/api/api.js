// src/api/api.js

const API_URL = import.meta.env.VITE_API_URL;
 

export const fetchTest = async () => {
  try {
    const res = await fetch(`${API_URL}/`);
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    return data.message;
  } catch (error) {
    console.error("Error fetching from backend:", error);
    throw error;
  }
};


export const fetchTestEntries = async () => {
  try {
    const res = await fetch(`${API_URL}/api/test`);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching test entries:", error);
    throw error;
  }
};
