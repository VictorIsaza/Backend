import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PersonaModule } from './persona/persona.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ViviendaModule } from './vivienda/vivienda.module';
import { SaludModule } from './salud/salud.module';
import { MaternoModule } from './materno/materno.module';
import { EducacionModule } from './educacion/educacion.module';
import { ProfesionModule } from './profesion/profesion.module';
import { MaquinariaModule } from './maquinaria/maquinaria.module';
import { EncuestaModule } from './encuesta/encuesta.module';


@Module({
  imports: [PersonaModule,ViviendaModule, 
    MongooseModule.forRoot('mongodb+srv://Admin:2868022fvs@cluster0.hg22m.mongodb.net/RESGUARDO_INDIGENA'), SaludModule, 
    MaternoModule, EducacionModule, ProfesionModule, MaquinariaModule, EncuestaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
