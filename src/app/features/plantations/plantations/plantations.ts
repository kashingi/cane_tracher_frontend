import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PlantationModel } from '../../../core/models/plantation-model';
import { PlantationService } from '../../../core/services/plantation-service';
import { Snackbar } from '../../../core/services/snackbar';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';


@Component({
  selector: 'app-plantations',
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './plantations.html',
  styleUrl: './plantations.scss',
})
export class Plantations implements OnInit {

  private plantationService = inject(PlantationService);
  private snackbar = inject(Snackbar);
  private cdr = inject(ChangeDetectorRef);

  plantations: PlantationModel[] = [];
  isLoading = true;
  displayedColumns = ['locationName', 'totalAcres', 'leasingStartDate', 'status', 'actions'];

  ngOnInit() {
    this.loadPlantations();
  }

  loadPlantations() {
    this.isLoading = true;
    this.plantationService.getAllPlantations().subscribe({
      next: (resp: any) => {
        console.log('Plantations:', resp?.payLoad);
        this.plantations = resp.payLoad;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        this.snackbar.danger(err?.error?.message, 'Close');
        this.isLoading = false;
      }
    });
  }

  deletePlantation(id: number) {
    if (confirm('Are you sure you want to deactivate this plantation?')) {
      this.isLoading = true;
      this.plantationService.deletePlantation(id).subscribe({
        next: (resp: any) => {
          this.snackbar.success(resp?.message, 'Close');
          this.loadPlantations();
          this.isLoading = false;
        },
        error: (err: any) => {
          this.snackbar.danger(err?.error?.message, 'Close');
          this.isLoading = false;
        }
      });
    }
  }
}
