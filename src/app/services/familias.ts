import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Familia } from '../types/familia';

@Injectable({
  providedIn: 'root',
})
export class Familias {
  private baseAPIUrl = 'http://localhost:3000/api/familias';

  constructor(private http: HttpClient) {}

  getAllFamilias() {
    return this.http.get<Familia[]>(this.baseAPIUrl);
  }

  getFamiliaById(id: number) {
    return this.http.get<Familia>(`${this.baseAPIUrl}/${id}`);
  }

  createFamilia(familia: Familia) {
    return this.http.post<Familia>(this.baseAPIUrl, familia);
  }

  updateFamilia(id: number, familia: Familia) {
    return this.http.put<Familia>(`${this.baseAPIUrl}/${id}`, familia);
  }

  deleteFamilia(id: number) {
    return this.http.delete<void>(`${this.baseAPIUrl}/${id}`);
  }
}
