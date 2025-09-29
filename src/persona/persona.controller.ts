import { Body, Controller, Post } from '@nestjs/common';
import { personaDTO } from 'src/dto/persona';
import { PersonasService } from './persona.service';

@Controller('persona')
export class PersonaController {
  constructor(private readonly personaService: PersonasService) {}

@Post()
  async crearPersona(@Body()personas: personaDTO) {
    const respuesta = await this.personaService.crearPersona(personas)
    return {ok:true,respuesta}

  }

}

