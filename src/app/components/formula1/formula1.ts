import { Component } from '@angular/core';
import { Formula1Service } from '../../servicios/formula1';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formula1',
  imports: [CommonModule, FormsModule],
  templateUrl: './formula1.html',
  styleUrl: './formula1.css',
})
export class Formula1 {
  carreras: any = {};

  sesiones: any = {};

  anios = [ 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
  anio: number = 0;

  constructor(private formula1Service: Formula1Service) {
  }

  consultarInformacion() {
    this.formula1Service.getCarreras(this.anio).subscribe(
      (result:any) => {
        //console.log(result);
        this.carreras = result;
        console.log(this.carreras);
      },
      (error:any) => {
        console.log(error);
      }
    );
  }

  consultarSesiones(idSesion: number) {
    this.formula1Service.getSesiones(idSesion).subscribe(
      (result:any) => {
        this.sesiones = result;
        console.log(this.sesiones);
      },
      (error:any) => {
        console.log(error);
      }
    );
  }
}
