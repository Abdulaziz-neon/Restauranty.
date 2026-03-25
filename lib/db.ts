import { getToken } from "@/lib/auth";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Category {
  id: number;
  name: string;
  isActive: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: Category;
  rating: number;
  reviewsCount: number;
  isAvailable: boolean;
  isActive: boolean;
}

export interface CartItemApi {
  id: number;
  quantity: number;
  product: Product;
}

export interface CartData {
  id: number;
  userId: number;
  items: CartItemApi[];
  totalPrice: number;
}

interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

interface AuthUser {
  id: number;
  username: string;
  firstName: string | null;
  lastName: string | null;
  isActive: boolean;
}

interface AuthData {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface AuthResponse {
  statusCode: number;
  message: string;
  data: AuthData;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
  headers?: Record<string, string>;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", body, auth = false, headers = {} } = options;

  const reqHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (auth) {
    const token = getToken();
    if (token) {
      reqHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: reqHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({ message: "Xatolik yuz berdi" }));

  if (!res.ok) {
    const msg = Array.isArray(data.message) ? data.message[0] : data.message;
    throw new Error(msg || `HTTP ${res.status}`);
  }

  return data as T;
}

export const authApi = {
  signup: (data: { email: string; username: string; password: string }) =>
    apiFetch<AuthResponse>("/auth/signup", { method: "POST", body: data }),

  signin: (data: { username: string; password: string }) =>
    apiFetch<AuthResponse>("/auth/signin", { method: "POST", body: data }),

  logout: () =>
    apiFetch("/auth/logout", { method: "POST", auth: true }),
};

export const categoriesApi = {
  getAll: () =>
    apiFetch<ApiResponse<Category[]>>("/categories"),
};

export const productsApi = {
  getAll: () =>
    apiFetch<ApiResponse<Product[]>>("/products"),

  getById: (id: number) =>
    apiFetch<ApiResponse<Product>>(`/products/${id}`),

  getByCategory: (categoryId: number) =>
    apiFetch<ApiResponse<Product[]>>(`/products?categoryId=${categoryId}`),
};

export const cartApi = {
  getCurrent: (userId: number) =>
    apiFetch<ApiResponse<CartData>>(`/cart/current?userId=${userId}`, { auth: true }),

  addItem: (data: { userId: number; productId: number; quantity: number }) =>
    apiFetch<ApiResponse<CartData>>("/cart/items", { method: "POST", body: data, auth: true }),

  removeItem: (productId: number) =>
    apiFetch<ApiResponse<CartData>>(`/cart/item/${productId}`, { method: "DELETE", auth: true }),
};

export function saveTokenToCookie(token: string, username: string) {
  const maxAge = 60 * 60 * 24 * 7;
  document.cookie = `accessToken=${token}; path=/; max-age=${maxAge}`;
  document.cookie = `username=${username}; path=/; max-age=${maxAge}`;
}

export function removeUserCookies() {
  document.cookie = "accessToken=; path=/; max-age=0";
  document.cookie = "username=; path=/; max-age=0";
}

export function getImageUrl(path: string): string {
  if (!path) return "/img/avqot.svg";
  if (path.startsWith("http")) return path;
  const baseUrl = "https://anorkhulov.uz";
  return `${baseUrl}/${path}`;
}