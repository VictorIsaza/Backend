import { IEducacion } from "src/educacion/educacion.model";
import { IMaquinaria } from "src/maquinaria/maquinaria.model";
import { IMaterno } from "src/materno/materno.model";
import { IPersona } from "src/persona/persona.model";
import { IProfesion } from "src/profesion/profesion.model";
import { ISalud } from "src/salud/salud.model";
import { IVivienda } from "src/vivienda/vivienda.model";

export class encuestaDTO{
    Fecha: Date;
    Lugar: String;
    Persona: IPersona;
    Maquinaria: IMaquinaria;
    Educacion: IEducacion
    Materno: IMaterno;
    Profesion: IProfesion;
    Salud: ISalud;
    Vivienda: IVivienda;

    
}