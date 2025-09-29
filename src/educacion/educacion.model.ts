import mongoose from 'mongoose';

export const EducacuionSchema = new mongoose.Schema({
  primaria: String,
  lugar: String,
  secundaria: String,
  donde: String,
  profesional: String,
  donde_Profesional: String,
  otros: String,
});

export interface IEducacion extends mongoose.Document {
  primaria: string,
  lugar: string,
  secundaria: string,
  donde: string,
  profesional: string,
  dondeP_rofesional: string,
  otros: string,
}
