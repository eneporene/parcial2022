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
          'x-rapidapi-key': '54ca09fedbmsh798cd2515bc34b5p1ac5b2jsn8d4150a4b076' ,
        }),
      }
      return this.http.get(`https://f1-live-motorsport-data.p.rapidapi.com/races/${anio}`, httpOptions);

  }
}
