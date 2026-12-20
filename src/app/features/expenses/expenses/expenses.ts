import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { ExpenseService } from '../../../core/services/expense-service';
import { Snackbar } from '../../../core/services/snackbar';
import { ExpenseModel } from '../../../core/models/expense-model';

@Component({
  selector: 'app-expenses',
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
  templateUrl: './expenses.html',
  styleUrl: './expenses.scss',
})
export class Expenses {

  private expenseService = inject(ExpenseService);
  private snackbar = inject(Snackbar);
  private cdr = inject(ChangeDetectorRef);

  expenses: ExpenseModel[] = [];
  isLoading = true;
  displayedColumns = ['category', 'plantationName', 'transactionDate', 'amount', 'status', 'actions'];

  ngOnInit() {
    this.loadExpenses();
  }

  loadExpenses() {
    this.isLoading = true;
    this.expenseService.getMyExpenses().subscribe({
      next: (resp: any) => {
        this.expenses = resp.payLoad;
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

  deleteExpense(id: number) {
    this.isLoading = false;
    this.expenseService.deleteExpense(id).subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.loadExpenses()
        this.snackbar.success(resp?.message, 'Close');
      },
      error: (err: any) => {
        this.isLoading = false;
        this.cdr.markForCheck();
        this.snackbar.danger(err?.error?.message, 'Close');
      }
    });
  }
}
