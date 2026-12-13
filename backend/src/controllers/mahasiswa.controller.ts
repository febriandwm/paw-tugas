import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/data-source";
import { Mahasiswa } from "../entities/Mahasiswa";

const mhsRepo = () => AppDataSource.getRepository(Mahasiswa);

export const getAllMahasiswa = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await mhsRepo().find({ order: { id: "ASC" } });
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getMahasiswaById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, message: "ID harus berupa angka" });
    }

    const data = await mhsRepo().findOneBy({ id });
    if (!data) {
      return res.status(404).json({ success: false, message: "Mahasiswa tidak ditemukan" });
    }
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createMahasiswa = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mahasiswa = mhsRepo().create(req.body);
    const saved = await mhsRepo().save(mahasiswa);
    res.status(201).json({ success: true, message: "Data mahasiswa ditambahkan", data: saved });
  } catch (error) {
    next(error);
  }
};

export const updateMahasiswa = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, message: "ID harus berupa angka" });
    }

    const mahasiswa = await mhsRepo().findOneBy({ id });
    if (!mahasiswa) {
      return res.status(404).json({ success: false, message: "Mahasiswa tidak ditemukan" });
    }

    mhsRepo().merge(mahasiswa, req.body);
    const updated = await mhsRepo().save(mahasiswa);
    res.json({ success: true, message: "Data mahasiswa diperbarui", data: updated });
  } catch (error) {
    next(error);
  }
};

export const deleteMahasiswa = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, message: "ID harus berupa angka" });
    }

    const result = await mhsRepo().delete(id);
    if (result.affected === 0) {
      return res.status(404).json({ success: false, message: "Mahasiswa tidak ditemukan" });
    }
    res.json({ success: true, message: "Data mahasiswa berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};
