import { Routes } from '@angular/router';
import { Formula1 } from './components/formula1/formula1';
import { Recetas } from './components/recetas/recetas';

export const routes: Routes = [
    {path:"formula1", component: Formula1},
    {path:"recetas", component: Recetas}
];
