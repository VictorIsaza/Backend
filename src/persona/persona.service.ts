import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IPersona } from './persona.model';
import { personaDTO } from 'src/dto/persona';

@Injectable()
export class PersonasService {

    constructor(@InjectModel('persona')private personaModel:Model<IPersona>){}
    
        async crearPersona(persona: personaDTO): Promise<IPersona>{
            const respuesta = await this.personaModel.create(persona)
            return respuesta.save()
        }

}

