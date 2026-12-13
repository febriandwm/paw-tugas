import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("mahasiswa")
export class Mahasiswa {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true, length: 20 })
  nim!: string;

  @Column({ type: "varchar", length: 100 })
  nama!: string;

  @Column({ type: "varchar", length: 100 })
  jurusan!: string;

  @Column({ type: "int" })
  angkatan!: number;

  @Column({ type: "decimal", precision: 3, scale: 2, default: 0 })
  ipk!: number;

  @CreateDateColumn()
  createdAt!: Date;
}
