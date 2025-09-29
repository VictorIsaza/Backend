import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IMaterno } from './materno.model';
import { maternoDTO } from 'src/dto/materno';

@Injectable()
export class MaternoService {
  constructor(@InjectModel('materno') private saludModel: Model<IMaterno>) {}

  async crearMaterno(salud: maternoDTO): Promise<IMaterno> {
    const respuesta = await this.saludModel.create(salud);
    return respuesta.save();
  }
}
