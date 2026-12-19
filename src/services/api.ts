import axios, { AxiosError } from "axios";

/**
 * Axios client for the separate FastAPI backend.
 *
 * The base URL comes only from VITE_API_BASE_URL (see .env.example); nothing
 * is hardcoded. No endpoints are defined here on purpose: add one function per
 * endpoint in src/services/<domain>.ts once the backend contract is agreed.
 */
const baseURL = import.meta.env.VITE_API_BASE_URL?.trim() || undefined;

/** False until VITE_API_BASE_URL is set; screens then show labelled demo data. */
export const isApiConfigured = Boolean(baseURL);

export const apiClient = axios.create({
  ...(baseURL ? { baseURL } : {}),
  timeout: 15_000,
  headers: { Accept: "application/json" },
});

export class ApiError extends Error {
  readonly status: number | null;
  readonly details: unknown;

  constructor(message: string, status: number | null, details: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

/** Reads FastAPI's `{ "detail": ... }` error body when it is a plain string. */
function readDetail(data: unknown): string | null {
  if (typeof data === "object" && data !== null && "detail" in data) {
    const detail = (data as { detail: unknown }).detail;
    if (typeof detail === "string") return detail;
  }
  return null;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (error instanceof AxiosError) {
    if (error.response) {
      const message =
        readDetail(error.response.data) ??
        `The server responded with an error (${error.response.status}).`;
      return new ApiError(message, error.response.status, error.response.data);
    }
    return new ApiError(
      "Could not reach the FoodBridge AI backend. Check that it is running and that VITE_API_BASE_URL is correct.",
      null,
      null,
    );
  }
  return new ApiError(error instanceof Error ? error.message : "Something went wrong.", null, null);
}

apiClient.interceptors.request.use((config) => {
  if (!isApiConfigured) {
    throw new ApiError(
      "No backend address is set. Add VITE_API_BASE_URL to your environment.",
      null,
      null,
    );
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);
