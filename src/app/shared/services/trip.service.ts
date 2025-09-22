import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  setTrips(user: any, userId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}`, user);
  }

  getTrips(login: string): Observable<any> {
    return this.http.get<any[]>(`${this.apiUrl}`).pipe(
      map((users: any[]) => users.find(user => user.login === login))
    );
  }
}
