import axios from "axios";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8081",
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = error.response?.data;

    return Promise.reject({
      status: error.response?.status,
      title: apiError?.title ?? "Request failed",
      detail: apiError?.detail ?? error.message,
      errors: apiError?.errors,
      traceId: apiError?.traceId,
    });
  }
);