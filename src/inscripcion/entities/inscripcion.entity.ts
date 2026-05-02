import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Estudiante } from './estudiante.entity';
import { Curso } from './curso.entity';

@Entity('inscripcion')
export class Inscripcion {
  @PrimaryColumn({ type: 'varchar', length: 15 })
  dui_estudiante: string;

  @PrimaryColumn({ type: 'varchar', length: 20 })
  codigo_curso: string;

  @ManyToOne(() => Estudiante, (estudiante) => estudiante.inscripciones, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'dui_estudiante' })
  estudiante: Estudiante;

  @ManyToOne(() => Curso, (curso) => curso.inscripciones, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'codigo_curso' })
  curso: Curso;
}
