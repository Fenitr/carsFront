export type User = {
  id: number;
  username: string;
  email: string;
};

export type LoginResponse = {
  status: number;
  message: string;
  token: string;
  user: User;
};

export type RegisterBody = {
  username: string;
  email: string;
  password: string;
};

export type Car = {
  id?: number;
  marque: string;
  modele: string;
  annee: number;
  prix: number;
  couleur: string;
  kilometrage: number;
  carburant: string;
  description: string;
  user_id?: number;
  created_at?: string | null;
  updated_at?: string | null;
};

const API_BASE_KEY = "apiBase";
const TOKEN_KEY = "token";
const USER_KEY = "user";

export function getApiBase(): string {
  const stored = localStorage.getItem(API_BASE_KEY);
  if (stored) return stored;
  // default to local backend so user doesn't need to configure anything
  const defaultBase = "http://localhost:8080";
  try {
    localStorage.setItem(API_BASE_KEY, defaultBase);
  } catch {
    // ignore if storage not available
  }
  return defaultBase;
}

export function setApiBase(url: string) {
  localStorage.setItem(API_BASE_KEY, url);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export function getUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

export function setUser(user: User | null) {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(USER_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const base = getApiBase();
  const normalizedBase = base
    ? base.endsWith("/")
      ? base.slice(0, -1)
      : base
    : "";
  const cleanedPath = path.startsWith("/") ? path : `/${path}`;
  const url = normalizedBase ? normalizedBase + cleanedPath : cleanedPath;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) (headers as any).Authorization = `Bearer ${token}`;

  const res = await fetch(url, { ...options, headers });
  const contentType = res.headers.get("content-type");
  let data: any = null;
  if (contentType && contentType.includes("application/json")) {
    data = await res.json();
  } else {
    const text = await res.text();
    try {
      data = JSON.parse(text);
    } catch {
      data = text as any;
    }
  }
  if (!res.ok) {
    const err = new Error((data && data.message) || res.statusText);
    // @ts-expect-error add status
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export async function register(body: RegisterBody) {
  return request<{ status: number; message: string }>(`/register`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function login(body: { email: string; password: string }) {
  const data = await request<LoginResponse>(`/login`, {
    method: "POST",
    body: JSON.stringify(body),
  });
  setToken(data.token);
  setUser(data.user);
  return data;
}

export async function logout() {
  await request<{ status: number; message: string }>(`/logout`, {
    method: "POST",
  });
  setToken(null);
  setUser(null);
}

export async function getCars() {
  return request<Car[]>(`/voitures`, { method: "GET" });
}

export async function getCar(id: number) {
  return request<Car>(`/voitures/${id}`, { method: "GET" });
}

export async function createCar(
  car: Omit<Car, "id" | "created_at" | "updated_at" | "user_id">,
) {
  return request<{ status: number; message: string; data: Car }>(`/voitures`, {
    method: "POST",
    body: JSON.stringify(car),
  });
}

export async function updateCar(id: number, partial: Partial<Car>) {
  return request<{ status: number; message: string }>(`/voitures/${id}`, {
    method: "PUT",
    body: JSON.stringify(partial),
  });
}

export async function deleteCar(id: number) {
  return request<{ status: number; message: string }>(`/voitures/${id}`, {
    method: "DELETE",
  });
}
