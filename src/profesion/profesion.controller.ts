import { Body, Controller, Post } from '@nestjs/common';
import { ProfesionService } from './profesion.service';
import { profesionDTO } from 'src/dto/profesion';

@Controller('profesion')
export class ProfesionController {
  constructor(private readonly profesionService: ProfesionService) {}

  @Post()
        async crearProfesion(@Body()profesion: profesionDTO) {
          const respuesta = await this.profesionService.crearProfesion(profesion)
          return {ok:true,respuesta}
      
        }
}
