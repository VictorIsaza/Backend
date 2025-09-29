import mongoose from 'mongoose';

export const MaquinariaSchema = new mongoose.Schema({
  posee_maquinaria: String,
  tipo_maquinaria: String,
  estado_maquinaria: String,
  maquinaria_propia_prestada: String,
});

export interface IMaquinaria extends mongoose.Document {
  posee_maquinaria: string;
  tipo_maquinaria: string;
  estado_maquinaria: string;
  maquinaria_propia_prestada: string;
}
