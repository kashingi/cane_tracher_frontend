import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Snackbar } from '../../../core/services/snackbar';


@Component({
  selector: 'app-verify-email',
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.scss',
})
export class VerifyEmail implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);
  private snackbar = inject(Snackbar);
  private cdr = inject(ChangeDetectorRef);

  isLoading = true;
  success = false;

  ngOnInit() {
    const token = this.route.snapshot.queryParamMap.get('token');

    if (!token) {
      this.isLoading = false;
      this.success = false;
      this.snackbar.warning('Invalid verification link.', 'Close');
      return;
    }

    this.verifyEmail(token);
  }

  verifyEmail(token: string) {
    this.authService.verifyEmail(token).subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.success = true;
        this.snackbar.success(resp.message, 'Close');
        this.router.navigate(['/auth/login']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.success = false;
        this.snackbar.danger(err.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }
}
