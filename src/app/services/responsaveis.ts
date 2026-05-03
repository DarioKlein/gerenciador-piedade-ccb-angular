import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateResponsavel, Responsavel } from '../types/responsavel';

@Injectable({
  providedIn: 'root',
})
export class ResponsaveisService {
  private baseAPIUrl = 'http://localhost:3000/api/responsaveis';

  constructor(private http: HttpClient) {}

  getAllResponsaveis() {
    return this.http.get<Responsavel[]>(this.baseAPIUrl);
  }

  getResponsavelById(id: number) {
    return this.http.get<Responsavel>(`${this.baseAPIUrl}/${id}`);
  }

  createResponsavel(responsavel: CreateResponsavel) {
    return this.http.post<Responsavel>(this.baseAPIUrl, responsavel);
  }

  updateResponsavel(id: number, responsavel: Responsavel) {
    return this.http.put<Responsavel>(`${this.baseAPIUrl}/${id}`, responsavel);
  }

  deleteResponsavel(id: number) {
    return this.http.delete<void>(`${this.baseAPIUrl}/${id}`);
  }
}
