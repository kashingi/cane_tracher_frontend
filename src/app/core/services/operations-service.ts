import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { FieldOperationModel, FieldOperationRequest } from '../models/field-operation-model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OperationsService {

  private httpClient = inject(HttpClient);
  apiUrl = environment.apiUrl;

  createFieldOperation(data: any): Observable<FieldOperationRequest> {
    const createUrl = `${this.apiUrl}/field-operations/addFieldOperation`;

    return this.httpClient.post<FieldOperationRequest>(createUrl, data);
  }

  getFieldOperationsByPlantation(plantationId: number): Observable<FieldOperationModel[]> {
    const getByPlantationUrl = `${this.apiUrl}/field-operations/getByPlantation/${plantationId}`;

    return this.httpClient.get<FieldOperationModel[]>(getByPlantationUrl);
  }

  getMyFieldOperations(): Observable<FieldOperationModel[]> {
    const getMyOperationsUrl = `${this.apiUrl}/field-operations/getMyOperations`;
    
    return this.httpClient.get<FieldOperationModel[]>(getMyOperationsUrl);
  }

  getFieldOperationById(id: number): Observable<FieldOperationModel> {
    const getByIdUrl = `${this.apiUrl}/field-operations/getFieldOperationById/${id}`;

    return this.httpClient.get<FieldOperationModel>(getByIdUrl);
  }

  updateFieldOperation(id: number, data: any): Observable<FieldOperationModel> {
    const updateUrl = `${this.apiUrl}/field-operations/updateFieldOperation/${id}`;

    return this.httpClient.put<FieldOperationModel>(updateUrl, data);
  }

  deleteFieldOperation(id: number): Observable<any> {
    const softDeleteUrl = `${this.apiUrl}/field-operations/deleteOperation/${id}`;

    return this.httpClient.delete(softDeleteUrl);
  }
}
