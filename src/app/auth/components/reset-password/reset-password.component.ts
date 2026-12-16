import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PrimengModule } from '../../../primeng/primeng.module';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    PrimengModule
  ],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);

  token: string = '';
  errorMensaje = '';
  exitoMensaje = '';
  cargando = false;

  resetForm = new FormGroup({
    newPassword: new FormControl('', [Validators.required, Validators.minLength(8)])
  });

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get('token') || '';
    if (!this.token) {
      this.errorMensaje = 'Enlace inválido. Vuelve a solicitar el cambio de contraseña.';
    }
  }

  funCambiarClave() {
    if (this.resetForm.invalid || !this.token) return;
    this.errorMensaje = '';
    this.cargando = true;

    this.authService.restablecerPassword({
      token: this.token,
      newPassword: this.resetForm.value.newPassword!
    }).subscribe({
      next: () => {
        this.cargando = false;
        this.exitoMensaje = '¡Contraseña actualizada! Redirigiendo al login...';
        setTimeout(() => this.router.navigate(['/auth/login']), 1500);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err.error?.message || 'El enlace ha expirado o no es válido.';
      }
    });
  }
}