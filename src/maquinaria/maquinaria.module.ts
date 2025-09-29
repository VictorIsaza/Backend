import { Module } from '@nestjs/common';
import { MaquinariaService } from './maquinaria.service';
import { MaquinariaController } from './maquinaria.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { MaquinariaSchema } from './maquinaria.model';

@Module({
  imports: [
          MongooseModule.forFeature([{name: 'maquinaria', schema:MaquinariaSchema}])
          ],
  controllers: [MaquinariaController],
  providers: [MaquinariaService],
})
export class MaquinariaModule {}
