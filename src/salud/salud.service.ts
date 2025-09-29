import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ISalud } from './salud.model';
import { saludDTO } from 'src/dto/salud';
import { Model } from 'mongoose';

@Injectable()
export class SaludService {

    constructor(@InjectModel('salud') private saludModel: Model<ISalud>) {}
    
      async crearSalud(salud: saludDTO): Promise<ISalud> {
        const respuesta = await this.saludModel.create(salud);
        return respuesta.save();
      }
}
