import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  apiBaseUrl = "/api"

  constructor(private http: HttpClient, private userService: UserService) { }

  login(email: string, password: string): Observable<any>{
      const user = {email: email, password: password};
      return this.http.post<any>(`${this.apiBaseUrl}/login`, user);
  }

  saveStorage(res: any){
    this.userService.userRole.next(res.role);
    localStorage.setItem("user", JSON.stringify(res.user));
    localStorage.setItem("accessToken", res.accessToken);
  }

  isLogged():boolean{
    return localStorage.getItem('accessToken') !== null;
    //return JSON.parse(localStorage.getItem("user")) !== null;
  }

  logout():void{
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    this.userService.userRole.next('');
  }

}
