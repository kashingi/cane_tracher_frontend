import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { Snackbar } from '../../../core/services/snackbar';
import { RevenueService } from '../../../core/services/revenue-service';
import { RevenueModel } from '../../../core/models/revenue-model';

@Component({
  selector: 'app-revenues',
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './revenues.html',
  styleUrl: './revenues.scss',
})
export class Revenues {

  private revenueService = inject(RevenueService);
  private cdr = inject(ChangeDetectorRef);
  private snackbar = inject(Snackbar)

  revenues: RevenueModel[] = [];
  isLoading = true;
  displayedColumns = ['buyerName', 'plantationName', 'quantityTons', 'amount', 'transactionDate', 'status', 'actions'];

  ngOnInit() {
    this.loadRevenues();
  }

  loadRevenues() {
    this.isLoading = true;
    this.revenueService.getMyRevenues().subscribe({
      next: (resp: any) => {
        this.revenues = resp.payLoad;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }

  deleteRevenue(id: number) {
    this.isLoading = false;
    this.revenueService.deleteRevenue(id).subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.loadRevenues();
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
