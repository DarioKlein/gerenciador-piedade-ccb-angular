import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Setor } from '../types/setor';
import { Subject, Observable, switchMap, shareReplay, startWith, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Setores {
  private baseAPIUrl = 'http://localhost:3000/api/setores';

  private refresh$ = new Subject<void>();

  setores$: Observable<Setor[]> = this.refresh$.pipe(
    startWith(void 0),
    switchMap(() => this.http.get<Setor[]>(this.baseAPIUrl)),
    shareReplay(1),
  );

  constructor(private http: HttpClient) {}

  reload() {
    this.refresh$.next();
  }

  createSetor(setor: Setor) {
    return this.http.post<Setor>(this.baseAPIUrl, setor).pipe(tap(() => this.reload()));
  }

  updateSetor(id: number, setor: Setor) {
    return this.http.put<Setor>(`${this.baseAPIUrl}/${id}`, setor).pipe(tap(() => this.reload()));
  }

  deleteSetor(id: number) {
    return this.http.delete<void>(`${this.baseAPIUrl}/${id}`).pipe(tap(() => this.reload()));
  }

  getSetorById(id: number) {
    return this.http.get<Setor>(`${this.baseAPIUrl}/${id}`);
  }

  vinculaResponsavel(id: number, responsavel_id: number) {
    return this.http
      .post<void>(`${this.baseAPIUrl}/${id}/responsaveis`, { responsavel_id })
      .pipe(tap(() => this.reload()));
  }

  desvinculaResponsavel(id: number, responsavel_id: number) {
    return this.http
      .delete<void>(`${this.baseAPIUrl}/${id}/responsaveis/${responsavel_id}`)
      .pipe(tap(() => this.reload()));
  }
}
