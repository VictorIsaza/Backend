import { Module } from '@nestjs/common';
import { EncuestaService } from './encuesta.service';
import { EncuestaController } from './encuesta.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EncuestaSchema } from './encuesta.model';

@Module({
  imports: [
          MongooseModule.forFeature([{name: 'encuesta', schema:EncuestaSchema}])
        ],
  controllers: [EncuestaController],
  providers: [EncuestaService],
})
export class EncuestaModule {}
