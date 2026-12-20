import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ExpenseService } from '../../../core/services/expense-service';
import { PlantationService } from '../../../core/services/plantation-service';
import { Snackbar } from '../../../core/services/snackbar';

@Component({
  selector: 'app-expenses-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './expenses-form.html',
  styleUrl: './expenses-form.scss',
})
export class ExpensesForm {

  private formbuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private expenseService = inject(ExpenseService);
  private plantationService = inject(PlantationService);
  private cdr = inject(ChangeDetectorRef);
  private snackabr = inject(Snackbar);

  isEditMode = false;
  expenseId: number | null = null;
  isLoading = false;
  pageTitle = 'Add Expense';

  plantations: any[] = [];

  categories = [
    'LAND_LEASING',
    'LAND_PREPARATION',
    'PLANTING',
    'WEEDING',
    'FERTILIZER_PURCHASE',
    'FERTILIZER_APPLICATION',
    'SPRAYING',
    'HARVESTING',
    'TRANSPORTATION',
    'OTHER'
  ];

  form = this.formbuilder.group({
    plantationId: [null as number | null, Validators.required],
    cuttingCycleId: [null as number | null],
    category: ['', Validators.required],
    description: [''],
    transactionDate: [null as Date | null, Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]]
  });

  ngOnInit() {
    this.loadPlantations();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.expenseId = Number(id);
      this.pageTitle = 'Edit Expense';
      this.loadExpense(this.expenseId);
    }
  }

  loadPlantations() {
    this.isLoading = true;
    this.plantationService.getAllPlantations().subscribe({
      next: (resp: any) => {
        this.plantations = resp.payLoad;
        this.isLoading = false;
      },
      error: (err: any) => {
        this.isLoading = false;
        this.cdr.markForCheck();
        this.snackabr.danger(err?.error?.message, 'Close');
      }
    });
  }

  loadExpense(id: number) {
    this.expenseService.getExpenseById(id).subscribe({
      next: (resp: any) => {
        const data = resp.payLoad;
        this.form.patchValue({
          plantationId: data.plantationId,
          cuttingCycleId: data.cuttingCycleId,
          category: data.category,
          description: data.description,
          transactionDate: new Date(data.transactionDate),
          amount: data.amount
        });
      },
      error: (err: any) => {
        this.isLoading = false;
        this.cdr.markForCheck();
        this.snackabr.danger(err?.error?.message, 'Close');
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const value = this.form.value;

    const payload = {
      plantationId: value.plantationId!,
      cuttingCycleId: value.cuttingCycleId,
      category: value.category!,
      description: value.description,
      transactionDate: value.transactionDate!.toISOString().split('T')[0],
      amount: value.amount!
    };

    const request$ = this.isEditMode
      ? this.expenseService.updateExpense(this.expenseId!, payload)
      : this.expenseService.createExpense(payload);

    request$.subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.snackabr.success(resp.message, 'Close');
        this.router.navigate(['/expenses'])
      },
      error: (err: any) => {
        this.isLoading = false
        this.cdr.markForCheck();
        this.snackabr.danger(err?.error?.message, 'Close');
      }
    });
  }
}
