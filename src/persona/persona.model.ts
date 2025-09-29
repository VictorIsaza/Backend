import mongoose from "mongoose";

export const PersonaSchema = new mongoose.Schema({
    Primer_nombre: String,
    Segundo_nombre: String,
    Primer_apellido: String,
    Segundo_apellido: String,
    tipo_identificacion: String,
    Numero_identificacion: String,
    fecha_expedicion: Date,
    fecha_nacimiento: Date,
    Lugar_nacimiento: String,
    Genero: String,
    Estado_civil: String,
    Celular: String,
})

export interface IPersona extends mongoose.Document {
    Primer_nombre: string,
    Segundo_nombre: string,
    Primer_apellido: string,
    Segundo_apellido: string,
    tipo_identificacion: string,
    Numero_identificacion: String,
    fecha_expedicion: Date,
    fecha_nacimiento: Date,
    Lugar_nacimiento: string,
    Genero: string,
    Estado_civil: string,
    Celular: string,
}