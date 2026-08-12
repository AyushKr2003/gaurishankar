import { api } from "@/src/lib/api";
import { ENDPOINTS } from "@/src/constants/endpoints";
import type { LoginFormValues, OtpFormValues } from "@/src/types/auth";

export const authService = {
  async login(payload: LoginFormValues) {
    const response = await api.post(ENDPOINTS.AUTH.LOGIN, payload);
    return response.data;
  },

  async verifyLoginOtp(payload: OtpFormValues) {
    const response = await api.post(ENDPOINTS.AUTH.VERIFY_LOGIN_OTP, payload);
    return response.data;
  },

  async refreshToken() {
    const response = await api.post(ENDPOINTS.AUTH.REFRESH_TOKEN);
    return response.data;
  },

  async requestOtp(payload: { email: string }) {
    const response = await api.post(ENDPOINTS.AUTH.REQUEST_OTP, payload);
    return response.data;
  },
};
