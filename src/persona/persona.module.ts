import { Module } from '@nestjs/common';
import { PersonaController } from './persona.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { PersonaSchema } from './persona.model';
import { PersonasService } from './persona.service';

@Module({
  imports: [
    MongooseModule.forFeature([{name: 'persona', schema:PersonaSchema}])
  ],
  controllers: [PersonaController],
  providers: [PersonasService],
})
export class PersonaModule {}
