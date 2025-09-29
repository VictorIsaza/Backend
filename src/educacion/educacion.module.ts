import { Module } from '@nestjs/common';
import { EducacionService } from './educacion.service';
import { EducacionController } from './educacion.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EducacuionSchema } from './educacion.model';

@Module({
  imports: [
          MongooseModule.forFeature([{name: 'educacion', schema:EducacuionSchema}])
          ],
  controllers: [EducacionController],
  providers: [EducacionService],
})
export class EducacionModule {}
