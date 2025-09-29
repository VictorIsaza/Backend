import { Module } from '@nestjs/common';
import { ViviendaService } from './vivienda.service';
import { ViviendaController } from './vivienda.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ViviendaSchema } from './vivienda.model';

@Module({
  imports: [
      MongooseModule.forFeature([{name: 'vivienda', schema:ViviendaSchema}])
    ],
  controllers: [ViviendaController],
  providers: [ViviendaService],
})
export class ViviendaModule {}
