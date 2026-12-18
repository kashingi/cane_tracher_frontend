import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { inject } from '@angular/core';
import { UserService } from '../../../core/services/user-service';
import { UserModel } from '../../../core/models/user-model';
import { Snackbar } from '../../../core/services/snackbar';


@Component({
  selector: 'app-user-management',
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatSnackBarModule
  ],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss',
})
export class UserManagement {

  private userService = inject(UserService);
  private snackbar = inject(Snackbar);
  private cdr = inject(ChangeDetectorRef);

  users: UserModel[] = [];
  isLoading = true;
  displayedColumns = ['fullName', 'email', 'role', 'status', 'emailVerified', 'actions'];

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (resp: any) => {
        this.users = resp.payLoad;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }

  deactivateUser(id: number) {
    this.isLoading = true;
    this.userService.deleteUser(id).subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.loadUsers();
        this.snackbar.success(resp.message, 'Close');
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }
}
