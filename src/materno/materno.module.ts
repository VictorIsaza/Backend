import { Module } from '@nestjs/common';
import { MaternoService } from './materno.service';
import { MaternoController } from './materno.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { MaternoSchema } from './materno.model';

@Module({
  imports: [
        MongooseModule.forFeature([{name: 'materno', schema:MaternoSchema}])
        ],
  controllers: [MaternoController],
  providers: [MaternoService],
})
export class MaternoModule {}
