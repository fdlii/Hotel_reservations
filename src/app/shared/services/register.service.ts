import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  registerUser(user: { login: string; password: string }): Observable<any> {
    return this.loginUser(user).pipe(
      switchMap((response: any[]) => {
        if (response.length > 0) {
          throw new Error('Пользователь с таким логином уже существует');
        }
        return this.http.post(this.apiUrl, user);
      }),
      catchError((error) => {
        return throwError(() => error);
      })
    );
  }

  loginUser(user: { login: string; password: string }): Observable<any> {
    return this.http.get(`${this.apiUrl}?login=${user.login}`);
  }
}
