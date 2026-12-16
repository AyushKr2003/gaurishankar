import axios from "axios";

export const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Login requests answer 401 for a wrong password or OTP; the form shows that
// error itself, so they must not trigger a logout.
const AUTH_FLOW_PATHS = ["/auth/login", "/auth/verify_login_otp"];

let isRedirectingToLogin = false;

// The backend answers 401 when the admin session is missing, expired, or was
// replaced by a newer login. The dashboard only knows about the local
// "admin_auth" flag, so clear it and send the admin back to the login form
// instead of leaving a dashboard whose requests all fail.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url: string = error?.config?.url ?? "";
    const isAuthFlow = AUTH_FLOW_PATHS.some((path) => url.includes(path));

    if (
      status === 401 &&
      !isAuthFlow &&
      typeof window !== "undefined" &&
      localStorage.getItem("admin_auth") === "true" &&
      !isRedirectingToLogin
    ) {
      isRedirectingToLogin = true;
      localStorage.removeItem("admin_auth");
      window.location.assign("/?login=required");
    }

    return Promise.reject(error);
  },
);
