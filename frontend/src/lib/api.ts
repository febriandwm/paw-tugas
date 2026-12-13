const API_URL = import.meta.env.PUBLIC_API_URL;

export interface Mahasiswa {
  id: number;
  nim: string;
  nama: string;
  jurusan: string;
  angkatan: number;
  ipk: number | string;
}

export interface MahasiswaInput {
  nim: string;
  nama: string;
  jurusan: string;
  angkatan: number;
  ipk: number;
}

export interface User {
  id: number;
  nama: string;
  email: string;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new ApiError("Server backend tidak dapat dihubungi.", 0);
  }

  const body = await res.json().catch(() => null);
  if (!res.ok || body?.success === false) {
    throw new ApiError(body?.message ?? `Permintaan gagal (${res.status})`, res.status);
  }

  return body.data as T;
}

// Autentikasi
export const loginApi = (email: string, password: string) =>
  request<{ token: string; user: User }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const registerApi = (nama: string, email: string, password: string) =>
  request<User>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nama, email, password }),
  });

// CRUD Mahasiswa
export const getAllMahasiswa = () => request<Mahasiswa[]>("/mahasiswa");

export const createMahasiswa = (data: MahasiswaInput) =>
  request<Mahasiswa>("/mahasiswa", { method: "POST", body: JSON.stringify(data) });

export const updateMahasiswa = (id: number, data: Partial<MahasiswaInput>) =>
  request<Mahasiswa>(`/mahasiswa/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deleteMahasiswa = (id: number) =>
  request<void>(`/mahasiswa/${id}`, { method: "DELETE" });
