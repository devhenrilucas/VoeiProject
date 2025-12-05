import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Travels } from '../../interfaces/travels';

@Injectable({
  providedIn: 'root',
})
export class TravelsService {
  incluirViagem(travels: Travels) {
    throw new Error('Method not implemented.');
  }
  urlAPI = 'http://localhost:3000/travels';
  constructor(private http: HttpClient) {}

  getViagens(): Observable<Travels[]> {
    return this.http.get<Travels[]>(this.urlAPI)
  }

  deletarViagens(travels: Travels): Observable<Travels> {
    return this.http.delete<Travels>(this.urlAPI + "/" + travels.id);
  }

  incluirViagens(travels: Travels): Observable<Travels> {
    return this.http.post<Travels>(this.urlAPI, travels);
  }

  alterarViagens(travels: Travels): Observable<Travels> {
    return this.http.put<Travels>(this.urlAPI + "/" + travels.id, travels)
  }
}
