import { z } from "zod";

export const createMahasiswaSchema = z.object({
  nim: z.string().min(5, "NIM minimal 5 karakter").max(20, "NIM maksimal 20 karakter"),
  nama: z.string().min(3, "Nama minimal 3 karakter"),
  jurusan: z.string().min(2, "Jurusan wajib diisi"),
  angkatan: z.number().int().min(2000, "Angkatan minimal 2000").max(2030, "Angkatan tidak valid"),
  ipk: z.number().min(0, "IPK minimal 0.00").max(4, "IPK maksimal 4.00").optional().default(0),
});

export const updateMahasiswaSchema = createMahasiswaSchema.partial();
