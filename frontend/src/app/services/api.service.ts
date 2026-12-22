import { Injectable, inject } from '@angular/core';
import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private url = environment.apiUrl;

  private options() {
    const token = localStorage.getItem('ekta_token');

    return token
      ? {
          headers: new HttpHeaders({
            Authorization: `Bearer ${token}`
          })
        }
      : {};
  }

  get(path: string): Observable<any> {
    return this.http.get(this.url + path, this.options());
  }

  post(path: string, body: any): Observable<any> {
    return this.http.post(this.url + path, body, this.options());
  }

  patch(path: string, body: any): Observable<any> {
    return this.http.patch(this.url + path, body, this.options());
  }

  delete(path: string): Observable<any> {
    return this.http.delete(this.url + path, this.options());
  }
}