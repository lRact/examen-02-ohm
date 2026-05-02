import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { Inscripcion } from './inscripcion.entity';

@Entity('estudiante')
export class Estudiante {
  @PrimaryColumn({ type: 'varchar', length: 15 })
  dui: string;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'int', nullable: true })
  edad: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string;

  @Column({ type: 'text', nullable: true })
  direccion: string;

  @OneToMany(() => Inscripcion, (inscripcion) => inscripcion.estudiante)
  inscripciones: Inscripcion[];
}
