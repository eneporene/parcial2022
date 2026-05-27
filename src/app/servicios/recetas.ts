import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class RecetasService {
  constructor(private http: HttpClient) { 
  }

    getRecetas(name: string): Observable<any> {
      let httpOptions = {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
          'x-rapidapi-host': 'low-carb-recipes.p.rapidapi.com',
          'x-rapidapi-key': '3ed0e91dfcmsh5b28cc376b059adp1e07f7jsn4e35f9030367' ,
        }),
      }
      return this.http.get(`https://low-carb-recipes.p.rapidapi.com/search?name=${name}`, httpOptions);
  }
}
