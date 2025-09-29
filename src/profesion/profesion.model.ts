import mongoose from "mongoose";

export const ProfesionSchema = new mongoose.Schema({
nombre: String,
descripcion: String,
})

export interface IProfesion extends mongoose.Document {
nombre: string,
descripcion: string,
}