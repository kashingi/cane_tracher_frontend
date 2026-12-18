import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../../core/services/user-service';
import { Snackbar } from '../../../core/services/snackbar';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AuthService } from '../../../core/services/auth-service';


@Component({
  selector: 'app-user-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatIconModule,
    MatSlideToggleModule
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {

  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private snackbar = inject(Snackbar);

  isEditMode = false;
  userId: number | null = null;
  isLoading = false;
  pageTitle = 'Add New User';
  hidePassword = true;

  form = this.formBuilder.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: [''],
    role: ['USER', Validators.required],
    active: [true]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.userId = Number(id);
      this.pageTitle = 'Edit User';
      this.form.get('password')?.clearValidators();
      this.form.get('email')?.disable();
      this.loadUser(this.userId);
    } else {
      // Create mode → password required
      this.form.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    }
    this.form.get('password')?.updateValueAndValidity();
  }

  loadUser(id: number) {
    this.userService.getUserById(id).subscribe({
      next: (res: any) => {
        const user = res.payLoad || res.data || res;
        this.form.patchValue({
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          active: user.active
        });
        this.form.updateValueAndValidity();
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    if (this.isEditMode) {
      // UPDATE
      const payload = {
        fullName: this.form.value.fullName,
        role: this.form.value.role,
        active: this.form.value.active
      };

      this.userService.updateUser(this.userId!, payload).subscribe({
        next: (resp: any) => {
          this.isLoading = false;
          this.snackbar.success(resp.message, 'Close');
          this.router.navigate(['/users'])},
        error: (err: any) => {
          this.isLoading = false;
          this.snackbar.danger(err.error?.message, 'Close');
        }
      });

    } else {
      // CREATE → uses Auth signup
      const payload = {
        fullName: this.form.value.fullName,
        email: this.form.value.email,
        password: this.form.value.password,
        role: this.form.value.role
      };

      this.authService.signup(payload).subscribe({
        next: (resp: any) => {
          this.isLoading = false;
          this.snackbar.success(resp.message, 'Close');
          this.router.navigate(['/users']);
        },
        error: (err: any) => {
          this.isLoading = false;
          this.snackbar.danger(err.error?.message, 'Close');
        }
      });
    }
  }
}
