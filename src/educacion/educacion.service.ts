import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { educacionDTO } from 'src/dto/educacion';
import { IEducacion } from './educacion.model';
import { Model } from 'mongoose';

@Injectable()
export class EducacionService {

    constructor(@InjectModel('educacion') private EducacionModel: Model<IEducacion>) {}
    
      async crearEducacion(salud: educacionDTO): Promise<IEducacion> {
        const respuesta = await this.EducacionModel.create(salud);
        return respuesta.save();
      }
}
