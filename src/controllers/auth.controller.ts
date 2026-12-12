import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";

const userRepo = () => AppDataSource.getRepository(User);

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nama, email, password } = req.body;
    const existing = await userRepo().findOneBy({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: "Email sudah terdaftar" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepo().create({ nama, email, password: hashedPassword });
    await userRepo().save(user);

    res.status(201).json({
      success: true,
      message: "Registrasi berhasil",
      data: { id: user.id, nama: user.nama, email: user.email },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const user = await userRepo().findOneBy({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Email atau password salah" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Email atau password salah" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login berhasil",
      data: {
        token,
        user: { id: user.id, nama: user.nama, email: user.email },
      },
    });
  } catch (error) {
    next(error);
  }
};
