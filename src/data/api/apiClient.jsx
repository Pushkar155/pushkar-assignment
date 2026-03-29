import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://yourdomain.com",
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.response?.status;
    const message = error?.response?.data?.message;

    if (status === 401 && message === "Token is invalid!") {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (status === 401 && message === "Token expired!") {
      localStorage.clear();
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default apiClient;
