import { Router } from "express";
import {
  getAllMahasiswa,
  getMahasiswaById,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "../controllers/mahasiswa.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createMahasiswaSchema, updateMahasiswaSchema } from "../validators/mahasiswa.validator";

const router = Router();

router.get("/", getAllMahasiswa);
router.get("/:id", getMahasiswaById);
router.post("/", authMiddleware, validate(createMahasiswaSchema), createMahasiswa);
router.put("/:id", authMiddleware, validate(updateMahasiswaSchema), updateMahasiswa);
router.delete("/:id", authMiddleware, deleteMahasiswa);

export default router;
