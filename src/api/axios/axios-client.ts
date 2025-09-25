import axios, { AxiosError, AxiosInstance } from "axios";
import { RoutesPath } from "@/routes/routes";
import { triggerLoader } from "@/context/ui-context";

function getSubdomain(): string | null {
  const hostname = window.location.hostname; // ej: hades-tech.localhost
  const parts = hostname.split(".");

  // Caso localhost → agarramos lo que está antes de ".localhost"
  if (hostname.includes("localhost")) {
    return parts.length > 1 ? parts[0] : null;
  }
  
  return parts.length > 2 ? parts[0] : null;
}



// --- Instancias separadas ---
export const axiosAuth: AxiosInstance = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  headers: { "Content-Type": "application/json", "X-TENANT-DOMAIN": getSubdomain() || "" },
  timeout: 10000,
});

export const axiosRefresh: AxiosInstance = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  withCredentials: true,
  headers: { "Content-Type": "application/json", "X-TENANT-DOMAIN": getSubdomain() || "" },
  timeout: 10000,
});

const axiosClient: AxiosInstance = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  headers: { "Content-Type": "application/json", "X-TENANT-DOMAIN": getSubdomain() || "" },
  timeout: 10000,
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

axiosClient.interceptors.request.use(
  (config) => {
    const subdomain = getSubdomain();
    if (subdomain) {
      config.headers!["X-TENANT-DOMAIN"] = subdomain;
    }

    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers!["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest: any = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== "/auth/refresh"
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return axiosClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axiosRefresh.post("/auth/refresh");

        const newToken = (data as any).access_token;
        localStorage.setItem("token", newToken);

        axiosClient.defaults.headers.common["Authorization"] =
          "Bearer " + newToken;

        processQueue(null, newToken);

        return axiosClient(originalRequest);
      } catch (err) {
        console.log("Refresh token failed:", err);
        localStorage.removeItem("accessToken");
        window.location.href = RoutesPath.LOGIN
        processQueue(err, null);
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

axiosClient.interceptors.request.use(
  (config) => {
    triggerLoader(true); // 🔥 empieza el loader
    const subdomain = getSubdomain();
    if (subdomain) config.headers!["X-TENANT-DOMAIN"] = subdomain;
    const token = localStorage.getItem("accessToken");
    if (token) config.headers!["Authorization"] = `Bearer ${token}`;
    return config;
  },
  (error) => {
    triggerLoader(false);
    return Promise.reject(error);
  }
);

axiosClient.interceptors.response.use(
  (response) => {
    triggerLoader(false);
    return response;
  },
  async (error) => {
    triggerLoader(false);
    return Promise.reject(error);
  }
);

export default axiosClient;
