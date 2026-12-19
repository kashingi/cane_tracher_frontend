import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { FieldOperationModel } from '../../../core/models/field-operation-model';
import { OperationsService } from '../../../core/services/operations-service';
import { Snackbar } from '../../../core/services/snackbar';

@Component({
  selector: 'app-field-operations',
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
  templateUrl: './field-operations.html',
  styleUrl: './field-operations.scss',
})
export class FieldOperations {

  private operationService = inject(OperationsService);
  private cdr = inject(ChangeDetectorRef);
  private snackbar = inject(Snackbar);

  operations: FieldOperationModel[] = [];
  isLoading = false;
  displayedColumns = ['operationType', 'plantationName', 'operationDate', 'cost', 'status', 'actions'];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    this.operationService.getMyFieldOperations().subscribe({
      next: (resp: any) => {
        this.operations = resp.payLoad;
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

  delete(id: number) {
    this.isLoading = true;
    this.operationService.deleteFieldOperation(id).subscribe({
      next: (resp: any) => {
        this.snackbar.success(resp?.message, 'Close');
        this.loadData();
        this.isLoading = false;
      },
      error: (err: any) => {
        this.isLoading = false;
        this.snackbar.danger(err?.error?.message, 'Close');
        this.cdr.markForCheck();
      }
    });
  }
}
