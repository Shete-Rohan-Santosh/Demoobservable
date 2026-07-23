import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountPayable } from './account-payable.dto';

@Injectable({
  providedIn: 'root'
})
export class AccountPayableService {
  private apiUrl = 'http://localhost:3000/accountPayable';

  constructor(private http: HttpClient) { }

  getAll(): Observable<AccountPayable[]> {
    return this.http.get<AccountPayable[]>(this.apiUrl);
  }

  getById(id: number): Observable<AccountPayable> {
    return this.http.get<AccountPayable>(`${this.apiUrl}/${id}`);
  }

  create(payable: Omit<AccountPayable, 'id'>): Observable<AccountPayable> {
    return this.http.post<AccountPayable>(this.apiUrl, payable);
  }

  update(id: number, payable: AccountPayable): Observable<AccountPayable> {
    return this.http.put<AccountPayable>(`${this.apiUrl}/${id}`, payable);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

