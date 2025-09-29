import { Module } from '@nestjs/common';
import { SaludService } from './salud.service';
import { SaludController } from './salud.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SaludSchema } from './salud.model';

@Module({
  imports: [
      MongooseModule.forFeature([{name: 'salud', schema:SaludSchema}])
      ],
  controllers: [SaludController],
  providers: [SaludService],
})
export class SaludModule {}
