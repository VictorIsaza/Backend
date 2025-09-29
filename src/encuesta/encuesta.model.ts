import mongoose, { Schema } from "mongoose";
import { IEducacion } from "src/educacion/educacion.model";
import { IMaquinaria } from "src/maquinaria/maquinaria.model";
import { IMaterno } from "src/materno/materno.model";
import { IPersona } from "src/persona/persona.model";
import { IProfesion } from "src/profesion/profesion.model";
import { ISalud } from "src/salud/salud.model";
import { IVivienda } from "src/vivienda/vivienda.model";

export const EncuestaSchema = new mongoose.Schema({
    
    Fecha: {type: Date, default: Date.now()},
    Lugar: String,
    Persona: {type: Schema.Types.ObjectId, ref: 'persona'},
    Educacion: {type: Schema.Types.ObjectId, ref: 'educacion'},
    Maquinaria: {type: Schema.Types.ObjectId, ref: 'maquinaria'},
    Materno: {type: Schema.Types.ObjectId, ref: 'materno'},
    Profesion: {type: Schema.Types.ObjectId, ref: 'profesion'},
    Salud: {type: Schema.Types.ObjectId, ref: 'salud'},
    Vivienda: {type: Schema.Types.ObjectId, ref: 'vivienda'},
})

export interface IEncuesta extends mongoose.Document {
    
    Fecha:Date;
    Lugar:string;
    Persona:IPersona;
    Educacion: IEducacion;
    Maquinaria: IMaquinaria;
    Materno: IMaterno;
    Profesion: IProfesion;
    Salud:ISalud;
    Vivienda:IVivienda

    
}