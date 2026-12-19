import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { PlantationModel } from '../models/plantation-model';

@Injectable({
  providedIn: 'root',
})
export class PlantationService {

  private httpClient = inject(HttpClient);
  apiUrl = environment.apiUrl;

  createPlantation(data: PlantationModel): Observable<PlantationModel> {
    const createUrl = `${this.apiUrl}/plantations/createPlantation`;

    return this.httpClient.post<PlantationModel>(createUrl, data);
  }

  getAllPlantations(): Observable<PlantationModel[]> {
    const baseUrl = `${this.apiUrl}/plantations/getAllPlantations`;

    return this.httpClient.get<PlantationModel[]>(baseUrl);
  }

  getPlantationById(id: number): Observable<PlantationModel> {
    const getByIdUrl = `${this.apiUrl}/plantations/getPlantationById/${id}`;

    return this.httpClient.get<PlantationModel>(getByIdUrl);
  }

  updatePlantation(id: number, data: PlantationModel): Observable<PlantationModel> {
    const updateUrl = `${this.apiUrl}/plantations/${id}`;

    return this.httpClient.put<PlantationModel>(updateUrl, data);
  }

  activatePlantation(id: number): Observable<any> {
    const activateUrl = `${this.apiUrl}/plantations/activatePlantation/${id}`;
    return this.httpClient.put(activateUrl, {});
  }

  deactivatePlantation(id: number): Observable<any> {
    const deactivateUrl = `${this.apiUrl}/plantations/deactivatePlantation/${id}`;
    return this.httpClient.put(deactivateUrl, {});
  }
}
