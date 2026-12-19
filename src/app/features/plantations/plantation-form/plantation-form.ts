import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlantationService } from '../../../core/services/plantation-service';
import { Snackbar } from '../../../core/services/snackbar';
import { AuthService } from '../../../core/services/auth-service';


@Component({
  selector: 'app-plantation-form',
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
  templateUrl: './plantation-form.html',
  styleUrl: './plantation-form.scss',
})
export class PlantationForm {

  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private plantationService = inject(PlantationService);
  private snackbar = inject(Snackbar);
  private authService = inject(AuthService);

  isEditMode = false;
  plantationId: number | null = null;
  isLoading = false;
  pageTitle = 'Add New Plantation';

  owners: any[] = [];               // List of available owners
  currentOwnerName = '';            // Used in edit mode to display name

  form = this.formBuilder.group({
    locationName: ['', Validators.required],
    totalAcres: [null as number | null, [Validators.required, Validators.min(0.01)]],
    leasingStartDate: [null as Date | null, Validators.required],
    status: ['ACTIVE'],
    ownerId: [null as number | null]   // Only used by ADMIN
  });

  ngOnInit() {
    this.loadOwners();
    this.plantationId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.plantationId) {
      this.isEditMode = true;
      this.pageTitle = 'Edit Plantation';
      this.loadPlantation(this.plantationId);
    }
  }

  loadOwners() {
    this.authService.getUsersForOwnerAssignment().subscribe({
      next: (resp: any) => {
        this.owners = resp.payLoad;
        console.log('Owners:', this.owners);
      },
      error: (err: any) => {
        console.log('Error loading owners:', err);
        this.owners = [];
      }
    });
  }

  loadPlantation(id: number) {
    this.plantationService.getPlantationById(id).subscribe({
      next: (resp: any) => {
        const data = resp.payLoad;
        this.form.patchValue({
          locationName: data.locationName,
          totalAcres: data.totalAcres,
          leasingStartDate: new Date(data.leasingStartDate),
          status: data.status,
          ownerId: data.ownerId
        });

        // Set owner name for display
        this.currentOwnerName = data.owner?.fullName;
        console.log('Current Owner Name:', this.currentOwnerName);
        console.log('Owner Data', data.owner);
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const formValue = this.form.value;

    const payload = {
      locationName: formValue.locationName,
      totalAcres: formValue.totalAcres,
      leasingStartDate: this.formatDate(formValue.leasingStartDate),
      status: formValue.status,
      ownerId: formValue.ownerId
    };

    const request$ = this.isEditMode
      ? this.plantationService.updatePlantation(this.plantationId!, payload as any)
      : this.plantationService.createPlantation(payload as any);

    request$.subscribe({
      next: () => {
        this.router.navigate(['/plantations']);
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  private formatDate(date: Date | null | undefined): string {
    if (!date) return '';
    return date.toISOString().split('T')[0];
  }
}
