import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IEncuesta } from './encuesta.model';
import { encuestaDTO } from 'src/dto/encuesta';

@Injectable()
export class EncuestaService {
    constructor(
    @InjectModel('encuesta') private encuestaModel: Model<IEncuesta>,
  ) {}

  async crearEncuesta(encuesta: encuestaDTO): Promise<IEncuesta> {
    const respuesta = await this.encuestaModel.create(encuesta);
    return respuesta.save();
  }
  // Método para obtener todas las encuestas almacenadas en la base de datos
  async findAll(): Promise<IEncuesta[]> {
    const respuesta = await this.encuestaModel
      .find() // Obtiene todas las encuestas

      .populate('Persona')   // Rellena el campo Persona con su documento completo
      .populate('Educacion') 
      .populate('Maquinaria')
      .populate('Materno')   
      .populate('Profesion') 
      .populate('Salud')     
      .populate('Vivienda')  
      .exec(); // Ejecuta la consulta
    return respuesta; // Devuelve el resultado como un array de objetos que cumplen con la interfaz IEncuesta
  }
}

