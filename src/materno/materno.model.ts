import mongoose from 'mongoose';

export const MaternoSchema = new mongoose.Schema({
  fecha_ultimo_control: Date,
  semanas_gestacion: String,
  fecha_parto: Date,
  medicacion: String,
  estado: String,
  EPS: String,
  notas_adicionales: String,
});

export interface IMaterno extends mongoose.Document {
 fecha_ultimo_control: Date,
  semanas_gestacion: string,
  fecha_parto: Date,
  medicacion: string,
  estado: string,
  EPS: string,
  notas_adicionales: string,
}
