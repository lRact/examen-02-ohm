import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Profesor } from './profesor.entity';
import { Inscripcion } from './inscripcion.entity';

@Entity('curso')
export class Curso {
  @PrimaryColumn({ type: 'varchar', length: 20 })
  codigo_curso: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  area: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  especialidad: string;

  @Column({ type: 'date', nullable: true })
  inicio: Date;

  @Column({ type: 'date', nullable: true })
  fin: Date;

  @Column({ type: 'varchar', length: 20, nullable: true })
  codigo_profesor: string;

  @ManyToOne(() => Profesor, (profesor) => profesor.cursos, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'codigo_profesor' })
  profesor: Profesor;

  @OneToMany(() => Inscripcion, (inscripcion) => inscripcion.curso)
  inscripciones: Inscripcion[];
}
