import axios from "axios";
import { BASE_URL } from "../utils/const";

const TOKEN_KEY = "levendula-admin-token";
export const ADMIN_SESSION_ENDED = "levendula-admin-session-ended";

export function getAdminToken() {
  return typeof window === "undefined"
    ? null
    : window.sessionStorage.getItem(TOKEN_KEY);
}

export function clearAdminSession() {
  window.sessionStorage.removeItem(TOKEN_KEY);
  window.dispatchEvent(new Event(ADMIN_SESSION_ENDED));
}

const adminApi = axios.create({ baseURL: BASE_URL, timeout: 30000 });

adminApi.interceptors.request.use((config) => {
  const token = getAdminToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getAdminToken()) {
      clearAdminSession();
    }
    return Promise.reject(error);
  },
);

export async function loginAdmin(username, password) {
  const { data } = await axios.post(
    `${BASE_URL}/v1/admin/session`,
    { username, password },
    { timeout: 30000 },
  );
  window.sessionStorage.setItem(TOKEN_KEY, data.token);
}

export async function logoutAdmin() {
  try {
    await adminApi.delete("/v1/admin/session");
  } finally {
    clearAdminSession();
  }
}

export default adminApi;
