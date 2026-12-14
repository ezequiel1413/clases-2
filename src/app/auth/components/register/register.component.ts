import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  private authService = inject(AuthService);
  private router = inject(Router);

  errorMensaje: string = '';

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  funRegistrar() {
    if (this.registerForm.invalid) return;
    this.errorMensaje = '';

    this.authService.registroConNest(this.registerForm.value).subscribe({
      next: () => {
        localStorage.setItem('remember_email', this.registerForm.value.email || '');
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        console.error(error);
        this.errorMensaje = 'No se pudo crear la cuenta. Verifica que el correo no esté registrado.';
      }
    });
  }
}
