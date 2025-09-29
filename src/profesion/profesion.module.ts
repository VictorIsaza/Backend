import { Module } from '@nestjs/common';
import { ProfesionService } from './profesion.service';
import { ProfesionController } from './profesion.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ProfesionSchema } from './profesion.model';

@Module({
  imports: [
        MongooseModule.forFeature([{name: 'profesion', schema:ProfesionSchema}])
        ],
  controllers: [ProfesionController],
  providers: [ProfesionService],
})
export class ProfesionModule {}
