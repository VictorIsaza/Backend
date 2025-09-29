import { Injectable } from '@nestjs/common';
import { viviendaDTO } from 'src/dto/vivienda';
import { IVivienda } from './vivienda.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class ViviendaService {
  constructor(@InjectModel('vivienda') private viviendaModel: Model<IVivienda>) {}

  async crearVivienda(persona: viviendaDTO): Promise<IVivienda> {
    const respuesta = await this.viviendaModel.create(persona);
    return respuesta.save();
  }
}
