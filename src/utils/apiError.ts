import axios from "axios";

export const getApiErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.error ??
      (typeof error.response?.data === "string" ? error.response.data : null) ??
      `Request failed with status ${error.response?.status || 400}`
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
};