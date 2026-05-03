import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Bairro } from '../types/bairro';

@Injectable({
  providedIn: 'root',
})
export class Bairros {
  private baseAPIUrl = 'http://localhost:3000/api/bairros';

  constructor(private http: HttpClient) {}

  getAllBairros() {
    return this.http.get<Bairro[]>(this.baseAPIUrl);
  }

  getBairroById(id: number) {
    return this.http.get<Bairro>(`${this.baseAPIUrl}/${id}`);
  }

  createBairro(bairro: Bairro) {
    return this.http.post<Bairro>(this.baseAPIUrl, bairro);
  }

  updateBairro(id: number, bairro: Bairro) {
    return this.http.put<Bairro>(`${this.baseAPIUrl}/${id}`, bairro);
  }

  deleteBairro(id: number) {
    return this.http.delete<void>(`${this.baseAPIUrl}/${id}`);
  }
}
