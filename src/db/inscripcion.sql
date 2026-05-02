-- 1. Creamos la tabla Profesor primero
CREATE TABLE Profesor (
    codigo_profesor VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE, -- Asumo que no queremos correos repetidos
    especialidad VARCHAR(100)
);

-- 2. Creamos la tabla Estudiante
CREATE TABLE Estudiante (
    dui VARCHAR(15) PRIMARY KEY, 
    nombre VARCHAR(100) NOT NULL,
    edad INTEGER, -- (Recuerda mi advertencia sobre este campo 🚩)
    telefono VARCHAR(20),
    direccion TEXT
);

-- 3. Creamos la tabla Curso
-- Como un curso es impartido por 1 profesor, aquí va la llave foránea
CREATE TABLE Curso (
    codigo_curso VARCHAR(20) PRIMARY KEY,
    area VARCHAR(100),
    especialidad VARCHAR(100),
    inicio DATE,
    fin DATE,
    codigo_profesor VARCHAR(20),
    -- Relación: Si se borra un profe, el curso se queda sin profesor asignado (SET NULL)
    CONSTRAINT fk_profesor FOREIGN KEY (codigo_profesor) 
        REFERENCES Profesor(codigo_profesor) ON DELETE SET NULL
);

-- 4. Creamos la tabla intermedia para la relación "Inscrito" (Muchos a Muchos)
CREATE TABLE Inscripcion (
    dui_estudiante VARCHAR(15),
    codigo_curso VARCHAR(20),
    -- La llave primaria es la combinación de ambos para que un estudiante 
    -- no pueda inscribirse dos veces al mismo exacto curso
    PRIMARY KEY (dui_estudiante, codigo_curso),
    
    -- Llaves foráneas
    CONSTRAINT fk_estudiante FOREIGN KEY (dui_estudiante) 
        REFERENCES Estudiante(dui) ON DELETE CASCADE,
    CONSTRAINT fk_curso FOREIGN KEY (codigo_curso) 
        REFERENCES Curso(codigo_curso) ON DELETE CASCADE
);