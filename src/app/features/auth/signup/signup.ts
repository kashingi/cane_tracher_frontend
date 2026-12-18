import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { Snackbar } from '../../../core/services/snackbar';

@Component({
  selector: 'app-signup',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackbar = inject(Snackbar);

  hidePassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  form = this.formBuilder.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.form.value.password !== this.form.value.confirmPassword) {
      this.snackbar.warning('Passwords do not match', 'Close');
      return;
    }

    this.isLoading = true;

    const payload = {
      fullName: this.form.value.fullName, 
      email: this.form.value.email,
      password: this.form.value.password,
    }
    this.authService.signup(payload).subscribe({
      next: (resp: any) => {
        console.log('Signup successful:', resp);
        this.isLoading = false;
        this.snackbar.success(resp.message, 'Close');
        this.router.navigate(['/auth/login']);
        this.form.reset();
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err.error?.message, 'Close');
      }
    });
  }
}
