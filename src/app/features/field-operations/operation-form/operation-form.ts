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
import { OperationsService } from '../../../core/services/operations-service';
import { PlantationService } from '../../../core/services/plantation-service';
import { Snackbar } from '../../../core/services/snackbar';

@Component({
  selector: 'app-operation-form',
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
  templateUrl: './operation-form.html',
  styleUrl: './operation-form.scss',
})
export class OperationForm {

  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private operationsService = inject(OperationsService);
  private plantationService = inject(PlantationService);
  private snackbar = inject(Snackbar);
  private cdr = inject(ChangeDetectorRef);

  isEditMode = false;
  operationId: number | null = null;
  isLoading = false;
  pageTitle = 'Add Field Operation';

  plantations: any[] = [];

  operationTypes = [
    'LAND_PREPARATION',
    'PLANTING',
    'WEEDING',
    'FERTILIZER_APPLICATION',
    'SPRAYING',
    'HARVESTING',
    'TRANSPORTATION',
    'OTHER'
  ];

  form = this.formBuilder.group({
    plantationId: [null as number | null, Validators.required],
    cuttingCycleId: [null as number | null],
    operationType: ['', Validators.required],
    description: [''],
    operationDate: [null as Date | null, Validators.required],
    cost: [null as number | null]
  });

  ngOnInit() {
    this.loadPlantations();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.operationId = Number(id);
      this.pageTitle = 'Edit Field Operation';
      this.loadOperation(this.operationId);
    }
  }

  loadPlantations() {
    this.isLoading = true;
    this.plantationService.getAllPlantations().subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.plantations = resp.payLoad;2
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }

  loadOperation(id: number) {
    this.isLoading = true;
    this.operationsService.getFieldOperationById(id).subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.cdr.detectChanges();
        const data = resp.payLoad;
        this.form.patchValue({
          plantationId: data.plantationId,
          cuttingCycleId: data.cuttingCycleId,
          operationType: data.operationType,
          description: data.description,
          operationDate: new Date(data.operationDate),
          cost: data.cost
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
      operationType: value.operationType!,
      description: value.description,
      operationDate: value.operationDate!.toISOString().split('T')[0],
      cost: value.cost
    };

    const request$ = this.isEditMode
      ? this.operationsService.updateFieldOperation(this.operationId!, payload)
      : this.operationsService.createFieldOperation(payload);

    request$.subscribe({
      next: (resp: any) => {
        this.isLoading = false;
        this.snackbar.success(resp?.message, 'Close');
        this.router.navigate(['/field-operations'])},
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }
}
