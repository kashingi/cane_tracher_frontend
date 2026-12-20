import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { RevenueModel, RevenueRequest } from '../models/revenue-model';

@Injectable({
  providedIn: 'root',
})
export class RevenueService {

  private httpClient = inject(HttpClient);
  apiUrl = environment.apiUrl;

  createRevenue(data: any): Observable<RevenueModel> {
    const createUrl = `${this.apiUrl}/revenues/createRevenue`;

    return this.httpClient.post<RevenueModel>(createUrl, data);
  }

  getRevenueByPlantation(plantationId: number): Observable<RevenueModel[]> {
    const getUrl = `${this.apiUrl}/revenues/getRevenuesByPlantation/${plantationId}`

    return this.httpClient.get<RevenueModel[]>(getUrl);
  }

  getMyRevenues(): Observable<RevenueModel[]> {
    const getUrl = `${this.apiUrl}/revenues/getMyRevenues`;

    return this.httpClient.get<RevenueModel[]>(getUrl);
  }

  getById(id: number): Observable<RevenueModel> {
    const getUrl = `${this.apiUrl}/revenues/getRevenueById/${id}`;

    return this.httpClient.get<RevenueModel>(getUrl);
  }

  updateRevenue(id: number, data: any): Observable<RevenueModel> {
    const updateUrl = `${this.apiUrl}/revenues/updateRevenue/${id}`;

    return this.httpClient.put<RevenueModel>(updateUrl, data);
  }

  deleteRevenue(id: number): Observable<RevenueModel> {
    const deleteUrl = `${this.apiUrl}/revenues/deleteRevenue/${id}`;

    return this.httpClient.delete<RevenueModel>(deleteUrl);
  }
}
