import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class Formula1Service {

  constructor(private http: HttpClient) { 
  }

    getCarreras(anio: number): Observable<any> {
      let httpOptions = {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
          'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
          'x-rapidapi-key': '3ed0e91dfcmsh5b28cc376b059adp1e07f7jsn4e35f9030367' ,
        }),
      }
      return this.http.get(`https://f1-live-motorsport-data.p.rapidapi.com/races/${anio}`, httpOptions);
  }

  getSesiones(idSesion :number): Observable<any> {
      let httpOptions = {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
          'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
          'x-rapidapi-key': '3ed0e91dfcmsh5b28cc376b059adp1e07f7jsn4e35f9030367' ,
        }),
      }
      return this.http.get(`https://f1-live-motorsport-data.p.rapidapi.com/session/${idSesion}`, httpOptions);
  }
}
