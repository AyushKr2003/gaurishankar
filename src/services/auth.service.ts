import { api } from "@/src/lib/api";
import type { LoginFormValues, OtpFormValues } from "@/src/types/auth";

export const authService = {
    async login(payload: LoginFormValues) {
        const response = await api.post("/auth/login", payload);

        return response.data;
    },

    async verifyLoginOtp(payload: OtpFormValues) {
        const response = await api.post("/auth/verify_login_otp", payload);

        return response.data;
    },

    async refreshToken() {
        const response = await api.post("/auth/refresh_token");

        return response.data;
    },

    async requestOtp(payload: { email: string }) {
        const response = await api.post("/mail/requestOtp", payload);

        return response.data;
    },
};