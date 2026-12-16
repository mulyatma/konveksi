const BASE_URL = (
  import.meta.env.VITE_API_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError(
      "Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.",
      0,
    );
  }

  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // respons bukan JSON
  }

  if (!res.ok) {
    const d = data as { message?: string; error?: string } | null;
    throw new ApiError(
      d?.message ?? d?.error ?? `Permintaan gagal (${res.status}).`,
      res.status,
    );
  }

  return data as T;
}

export const apiPost = <T>(path: string, body: unknown) =>
  apiRequest<T>(path, {
    method: "POST",
    body: JSON.stringify(body),
  });

export const apiGet = <T>(path: string) =>
  apiRequest<T>(path, { method: "GET" });

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: AuthUser;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: AuthUser;
}

export const register = (payload: RegisterPayload) =>
  apiPost<unknown>("/api/auth/register", payload);

export const login = (payload: LoginPayload) =>
  apiPost<LoginResponse>("/api/auth/login", payload);

export const getMe = () =>
  apiGet<AuthResponse>("/api/auth/me");
