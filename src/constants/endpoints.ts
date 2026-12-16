export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    VERIFY_LOGIN_OTP: "/auth/verify_login_otp",
    REFRESH_TOKEN: "/auth/refresh_token",
    REQUEST_OTP: "/mail/requestOtp",
  },
  GALLERY: {
    GET_ALL: "/data/gallery",
    UPLOAD: "/data/gallery",
    DELETE: (id: string) => `/data/gallery/${id}`,
  },
  SHRINGAR: {
    GET: "/data/shringar",
    UPLOAD: "/data/shringar",
  },
  EVENTS: {
    GET_PUBLISHED: "/events",
    GET_ALL: "/events/all",
    CREATE: "/events",
    UPDATE: (id: string) => `/events/${id}`,
    DELETE: (id: string) => `/events/${id}`,
  },
} as const;
