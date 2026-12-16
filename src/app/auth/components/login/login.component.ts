import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  private authService = inject(AuthService);
  private router = inject(Router);

  errorMensaje: string = '';

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', Validators.required),
    rememberMe: new FormControl(false)
  });

  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedEmail = localStorage.getItem('remember_email');
      if (savedEmail) {
        this.loginForm.patchValue({
          email: savedEmail,
          rememberMe: true
        });
      }
    }
  }

  funIngresar() {
    if (this.loginForm.invalid) return;
    this.errorMensaje = '';

    const { email, password, rememberMe } = this.loginForm.value;

    this.authService.loginConNest({ email, password, rememberMe }).subscribe({
      next: (res: any) => {
        if (rememberMe) {
          localStorage.setItem('acces_token', res.token);
          sessionStorage.removeItem('acces_token');
          if (email) {
            localStorage.setItem('remember_email', email);
          }
        } else {
          sessionStorage.setItem('acces_token', res.token);
          localStorage.removeItem('acces_token');
          localStorage.removeItem('remember_email');
        }

        this.router.navigate(['/admin']);
      },
      error: (error) => {
        console.error(error);
        this.errorMensaje = 'Correo o contraseña incorrectos.';
      }
    });
  }
}