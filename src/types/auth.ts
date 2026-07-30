export type AuthStep = "login" | "otp" | "success";

export type LoginFormValues = {
  email: string;
  password: string;
};

export type OtpFormValues = {
  otp: string;
};

export type AuthApiResponse<TData = unknown> = {
  data?: TData;
  message?: string;
  success?: boolean;
};

export type LoginResponseData = {
  requiresOtp?: boolean;
  email?: string;
};
