import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { RevenueService } from '../../../core/services/revenue-service';
import { PlantationService } from '../../../core/services/plantation-service';
import { Snackbar } from '../../../core/services/snackbar';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-revenue-form',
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
  templateUrl: './revenue-form.html',
  styleUrl: './revenue-form.scss',
})
export class RevenueForm {

  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private revenueService = inject(RevenueService);
  private plantationService = inject(PlantationService);
  private snackbar = inject(Snackbar);
  private cdr = inject(ChangeDetectorRef);

  isEditMode = false;
  revenueId: number | null = null;
  isLoading = false;
  pageTitle = 'Add Sale / Revenue';

  plantations: any[] = [];

  form = this.formBuilder.group({
    plantationId: [null as number | null, Validators.required],
    cuttingCycleId: [null as number | null],
    buyerName: ['', Validators.required],
    quantityTons: [null as number | null],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    transactionDate: [null as Date | null, Validators.required]
  });

  ngOnInit() {
    this.loadPlantations();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.revenueId = Number(id);
      this.pageTitle = 'Edit Sale / Revenue';
      this.loadRevenue(this.revenueId);
    }
  }

  loadPlantations() {
    this.isLoading = true;
    this.plantationService.getAllPlantations().subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.plantations = resp.payLoad;
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }

  loadRevenue(id: number) {
    this.isLoading = true;
    this.revenueService.getById(id).subscribe({
      next: (resp: any) => {
        const data = resp.payLoad;
        this.form.patchValue({
          plantationId: data.plantationId,
          cuttingCycleId: data.cuttingCycleId,
          buyerName: data.buyerName,
          quantityTons: data.quantityTons,
          amount: data.amount,
          transactionDate: new Date(data.transactionDate)
        });
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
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
      buyerName: value.buyerName!,
      quantityTons: value.quantityTons,
      amount: value.amount!,
      transactionDate: value.transactionDate!.toISOString().split('T')[0]
    };

    const request$ = this.isEditMode
      ? this.revenueService.updateRevenue(this.revenueId!, payload)
      : this.revenueService.createRevenue(payload);

    request$.subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.snackbar.success(resp.message, 'Close');
        this.router.navigate(['/revenues'])
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }
}
