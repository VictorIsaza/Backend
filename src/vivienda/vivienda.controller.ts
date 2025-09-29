import { Body, Controller, Post } from '@nestjs/common';
import { ViviendaService } from './vivienda.service';
import { viviendaDTO } from 'src/dto/vivienda';

@Controller('vivienda')
export class ViviendaController {
  constructor(private readonly viviendaService: ViviendaService) {}

  @Post()
    async crearVivienda(@Body()vivienda: viviendaDTO) {
      const respuesta = await this.viviendaService.crearVivienda(vivienda)
      return {ok:true,respuesta}
  
    }
}
