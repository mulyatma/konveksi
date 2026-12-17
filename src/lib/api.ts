import type {
  Address,
  AddressPayload,
  ApiItemResponse,
  ApiListResponse,
  ApiMessageResponse,
  Category,
  CategoryPayload,
  ImageRef,
  Product,
  ProductPayload,
} from "../types";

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
        ...(options.body instanceof FormData
          ? {}
          : { "Content-Type": "application/json" }),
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

export const apiPut = <T>(path: string, body: unknown) =>
  apiRequest<T>(path, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const apiDelete = <T>(path: string) =>
  apiRequest<T>(path, { method: "DELETE" });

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

export interface UpdateProfilePayload {
  name?: string;
  email?: string;
  phone?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export const updateProfile = (payload: UpdateProfilePayload) =>
  apiPut<AuthResponse>("/api/auth/profile", payload);

export const changePassword = (payload: ChangePasswordPayload) =>
  apiPut<ApiMessageResponse>("/api/auth/password", payload);

// ----------------------------------------------------------------
// Kategori
// ----------------------------------------------------------------

export const fetchCategories = () =>
  apiGet<ApiListResponse<Category>>("/api/categories");

export const createCategory = (payload: CategoryPayload) =>
  apiPost<ApiItemResponse<Category>>("/api/categories", payload);

export const updateCategory = (id: string, payload: CategoryPayload) =>
  apiPut<ApiItemResponse<Category>>(`/api/categories/${id}`, payload);

export const deleteCategory = (id: string) =>
  apiDelete<ApiMessageResponse>(`/api/categories/${id}`);

// ----------------------------------------------------------------
// Produk
// ----------------------------------------------------------------

// Publik: hanya produk aktif, opsional filter ?category=<slug>
export const fetchProducts = (categorySlug?: string) =>
  apiGet<ApiListResponse<Product>>(
    categorySlug
      ? `/api/products?category=${encodeURIComponent(categorySlug)}`
      : "/api/products",
  );

// Admin: semua produk termasuk yang disembunyikan
export const fetchAllProducts = () =>
  apiGet<ApiListResponse<Product>>("/api/products/admin/all");

export const fetchProductBySlug = (slug: string) =>
  apiGet<ApiItemResponse<Product>>(`/api/products/${encodeURIComponent(slug)}`);

export const createProduct = (payload: ProductPayload) =>
  apiPost<ApiItemResponse<Product>>("/api/products", payload);

export const updateProduct = (id: string, payload: ProductPayload) =>
  apiPut<ApiItemResponse<Product>>(`/api/products/${id}`, payload);

export const deleteProduct = (id: string) =>
  apiDelete<ApiMessageResponse>(`/api/products/${id}`);

// ----------------------------------------------------------------
// Alamat (butuh login)
// ----------------------------------------------------------------

interface AddressListResponse {
  success: boolean;
  message?: string;
  data: Address[];
}

export const fetchAddresses = () =>
  apiGet<AddressListResponse>("/api/addresses");

export const addAddress = (payload: AddressPayload) =>
  apiPost<AddressListResponse>("/api/addresses", payload);

export const updateAddress = (addressId: string, payload: AddressPayload) =>
  apiPut<AddressListResponse>(`/api/addresses/${addressId}`, payload);

export const setDefaultAddress = (addressId: string) =>
  apiRequest<AddressListResponse>(
    `/api/addresses/${addressId}/default`,
    { method: "PATCH" },
  );

export const deleteAddress = (addressId: string) =>
  apiDelete<AddressListResponse>(`/api/addresses/${addressId}`);

// ----------------------------------------------------------------
// Upload gambar
// ----------------------------------------------------------------

export type UploadFolder = "products" | "categories";

// Admin: unggah satu gambar (multipart/form-data, field "file" + "folder").
export const uploadImage = (file: File, folder: UploadFolder) => {
  const form = new FormData();
  form.append("file", file);
  form.append("folder", folder);
  return apiRequest<ApiItemResponse<ImageRef>>("/api/uploads", {
    method: "POST",
    body: form,
  });
};
