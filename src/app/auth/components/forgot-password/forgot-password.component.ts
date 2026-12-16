import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PrimengModule } from '../../../primeng/primeng.module';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    PrimengModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {
  private authService = inject(AuthService);

  errorMensaje = '';
  exitoMensaje = '';
  cargando = false;

  forgotForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email])
  });

  funEnviarCorreo() {
    if (this.forgotForm.invalid) return;
    this.errorMensaje = '';
    this.exitoMensaje = '';
    this.cargando = true;

    this.authService.enviarLinkRecuperacion(this.forgotForm.value.email!).subscribe({
      next: (res) => {
        this.cargando = false;
        this.exitoMensaje = res.message || 'Se ha enviado un enlace de recuperación a tu correo.';
        this.forgotForm.reset();
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err.error?.message || 'No se pudo enviar el enlace. Verifica el correo.';
      }
    });
  }
}