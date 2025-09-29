import { Body, Controller, Post } from '@nestjs/common';
import { MaquinariaService } from './maquinaria.service';
import { maquinariaDTO } from 'src/dto/maquinaria';

@Controller('maquinaria')
export class MaquinariaController {
  constructor(private readonly maquinariaService: MaquinariaService) {}

   @Post()
          async crearMaquinaria(@Body()maquinaria: maquinariaDTO) {
            const respuesta = await this.maquinariaService.crearMaquinaria(maquinaria)
            return {ok:true,respuesta}
        
          }
}
