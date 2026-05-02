import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { Curso } from './curso.entity';

@Entity('profesor')
export class Profesor {
  @PrimaryColumn({ type: 'varchar', length: 20 })
  codigo_profesor: string;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  correo: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  especialidad: string;

  @OneToMany(() => Curso, (curso) => curso.profesor)
  cursos: Curso[];
}
