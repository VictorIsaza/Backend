import { Body, Controller, Get, Post } from '@nestjs/common';
import { EncuestaService } from './encuesta.service';
import { encuestaDTO } from 'src/dto/encuesta';

@Controller('encuesta')
export class EncuestaController {
  constructor(private readonly encuestaService: EncuestaService) {}

   @Post()
    async crearEncuesta(@Body()encuestas: encuestaDTO) {
      const respuesta = await this.encuestaService.crearEncuesta(encuestas)
      return {ok:true,respuesta}
  
    }

    @Get()
    async find(){
      return await this.encuestaService.findAll()
    }
}

