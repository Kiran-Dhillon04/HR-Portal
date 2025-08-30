import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MedicalDetail } from './medical.model';

@Injectable({
  providedIn: 'root'
})
export class MedicalService {
private apiUrl = 'http://localhost:4000/medical';

  constructor(private http: HttpClient) {}

  getAll(): Observable<MedicalDetail[]> {
    return this.http.get<MedicalDetail[]>(this.apiUrl);
  }

  add(medical: MedicalDetail): Observable<MedicalDetail> {
    return this.http.post<MedicalDetail>(this.apiUrl, medical);
  }

  update(medical: MedicalDetail): Observable<MedicalDetail> {
    return this.http.put<MedicalDetail>(`${this.apiUrl}/${medical.id}`, medical);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
