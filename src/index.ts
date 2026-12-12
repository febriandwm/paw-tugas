import "reflect-metadata";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource } from "./config/data-source";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import { notFoundHandler, errorHandler } from "./middlewares/error.middleware";
import authRoutes from "./routes/auth.routes";
import mahasiswaRoutes from "./routes/mahasiswa.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use("/api/auth", authRoutes);
app.use("/api/mahasiswa", mahasiswaRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log("Koneksi PostgreSQL berhasil");
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal koneksi ke database:", err);
  });
  