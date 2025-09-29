import { Body, Controller, Post } from '@nestjs/common';
import { MaternoService } from './materno.service';
import { maternoDTO } from 'src/dto/materno';

@Controller('materno')
export class MaternoController {
  constructor(private readonly maternoService: MaternoService) {}

  @Post()
  async crearMaterno(@Body() salud: maternoDTO) {
    const respuesta = await this.maternoService.crearMaterno(salud);
    return { ok: true, respuesta };
  }
}
