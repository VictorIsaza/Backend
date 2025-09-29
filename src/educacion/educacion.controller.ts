import { Body, Controller, Post } from '@nestjs/common';
import { EducacionService } from './educacion.service';
import { educacionDTO } from 'src/dto/educacion';

@Controller('educacion')
export class EducacionController {
  constructor(private readonly educacionService: EducacionService) {}

   @Post()
    async crearEducacion(@Body() salud: educacionDTO) {
      const respuesta = await this.educacionService.crearEducacion(salud);
      return { ok: true, respuesta };
    }
}
