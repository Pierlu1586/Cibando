import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiBaseUrl="/api"

  datiUtente = new BehaviorSubject<any>(null);
  userRole = new ReplaySubject();

  constructor(private http:HttpClient) { }

  insertUser(user: any): Observable<any>{
       const newUser = {
      name: user.name,
      surname: user.surname,
      email: user.email,
      password: user.password,
      serviceTerms: user.serviceTerms
    };
    return this.http.post<any>(`${this.apiBaseUrl}/register`, newUser);
  }
}
