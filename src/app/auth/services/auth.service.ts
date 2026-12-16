import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = environment.urlServidor;
  private http = inject(HttpClient);

  loginConNest(credenciales: any) {
    return this.http.post<any>(`${this.baseUrl}/auth/login`, credenciales);
  }

  registroConNest(datos: any) {
    return this.http.post<any>(`${this.baseUrl}/auth/register`, datos);
  }

  enviarLinkRecuperacion(email: string) {
    return this.http.post<any>(`${this.baseUrl}/auth/forgot-password`, { email });
  }

  restablecerPassword(datos: { token: string; newPassword: string }) {
    return this.http.post<any>(`${this.baseUrl}/auth/reset-password`, datos);
  }
}