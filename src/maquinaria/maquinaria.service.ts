import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IMaquinaria } from './maquinaria.model';
import { maquinariaDTO } from 'src/dto/maquinaria';

@Injectable()
export class MaquinariaService {

    constructor(@InjectModel('maquinaria') private maquinariaModel: Model<IMaquinaria>) {}
            
              async crearMaquinaria(maquinaria: maquinariaDTO): Promise<IMaquinaria> {
                const respuesta = await this.maquinariaModel.create(maquinaria);
                return respuesta.save();
              }
}
