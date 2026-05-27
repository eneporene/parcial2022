import { Component } from '@angular/core';
import { RecetasService } from '../../servicios/recetas';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recetas',
  imports: [CommonModule, FormsModule],
  templateUrl: './recetas.html',
  styleUrl: './recetas.css',
})
export class Recetas {

  recetas: any = {};

  nombreReceta: string = "";

  constructor(private recetasService: RecetasService) {
  }

  consultarReceta() {
    this.recetasService.getRecetas(this.nombreReceta).subscribe(
      (result:any) => {
        //console.log(result);
        this.recetas = result;
        console.log(this.recetas);
      },
      (error:any) => {
        console.log(error);
      }
    );
  }
}
