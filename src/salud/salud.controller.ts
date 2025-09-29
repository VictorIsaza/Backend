import { Body, Controller, Post } from '@nestjs/common';
import { SaludService } from './salud.service';
import { saludDTO } from 'src/dto/salud';

@Controller('salud')
export class SaludController {
  constructor(private readonly saludService: SaludService) {}

  @Post()
      async crearSalud(@Body()salud: saludDTO) {
        const respuesta = await this.saludService.crearSalud(salud)
        return {ok:true,respuesta}
    
      }
}
