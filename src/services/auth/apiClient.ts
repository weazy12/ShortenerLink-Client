import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://localhost:7040/api',
  withCredentials: true, // send HttpOnly cookies (ACCESS_TOKEN, REFRESH_TOKEN)
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
