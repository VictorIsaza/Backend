import mongoose from "mongoose";

export const SaludSchema = new mongoose.Schema({
Tipo_de_sangre: String,
Alergias: String,
tiene_alguna_enfermedad: String,
OBSERVACIONES_GENERALES: String,
DISCAPACIDAD_DIAGNOSTICADA: String,
CAUSA_DISCAPACIDAD: String,
DISCAPACIDAD_VISUAL: String,
DISCAPACIDAD_AUDITIVA: String,
DISCAPACIDAD_FISICA: String,
DISCAPACIDAD_COGNITIVA: String,
PROBLEMAS_EMOCIONALES: String,
OTROSPROBLEMAS: String
})

export interface ISalud extends mongoose.Document {
Tipo_de_sangre: string,
Alergias: string,
tiene_alguna_enfermedad: string,
OBSERVACIONES_GENERALES: string,
DISCAPACIDAD_DIAGNOSTICADA: string,
CAUSA_DISCAPACIDAD: string,
DISCAPACIDAD_VISUAL: string,
DISCAPACIDAD_AUDITIVA: string,
DISCAPACIDAD_FISICA: string,
DISCAPACIDAD_COGNITIVA: string,
PROBLEMAS_EMOCIONALES: string,
OTROSPROBLEMAS: string
}