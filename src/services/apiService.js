import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://10.10.0.88/api-formulir/",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user_data");
    }
    return Promise.reject(error);
  },
);

export default {
  getPasien(noReg) {
    return apiClient.get(`/pasien/${noReg}`);
  },
};
