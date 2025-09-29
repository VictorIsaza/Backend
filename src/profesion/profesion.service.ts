import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IProfesion } from './profesion.model';
import { profesionDTO } from 'src/dto/profesion';

@Injectable()
export class ProfesionService {

      constructor(@InjectModel('profesion') private profesionModel: Model<IProfesion>) {}
        
          async crearProfesion(profesion: profesionDTO): Promise<IProfesion> {
            const respuesta = await this.profesionModel.create(profesion);
            return respuesta.save();
          }
}
