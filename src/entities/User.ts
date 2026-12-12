import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100 })
  nama!: string;

  @Column({ type: "varchar", unique: true, length: 100 })
  email!: string;

  @Column({ type: "varchar" })
  password!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
