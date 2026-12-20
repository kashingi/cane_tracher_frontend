import { inject, Injectable } from '@angular/core';
import { ExpenseModel, ExpenseRequest } from '../models/expense-model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {

  private httpClient = inject(HttpClient);
  apiUrl = environment.apiUrl;

  createExpense(data: any): Observable<ExpenseModel> {
    const createUrl = `${this.apiUrl}/expenses/createExpense`;
    
    return this.httpClient.post<ExpenseModel>(createUrl, data);
  }

  getExpensesByPlantation(plantationId: number): Observable<ExpenseModel[]> {
    const getByPlantationUrl = `${this.apiUrl}/expenses/getByPlantation/${plantationId}`;

    return this.httpClient.get<ExpenseModel[]>(getByPlantationUrl);
  }

  getMyExpenses(): Observable<ExpenseModel[]> {
    const getMyExpensesUrl = `${this.apiUrl}/expenses/getMyExpenses`;
    
    return this.httpClient.get<ExpenseModel[]>(getMyExpensesUrl);
  }

  getExpenseById(id: number): Observable<ExpenseModel> {
    const getByIdUrl = `${this.apiUrl}/expenses/getExpenseById/${id}`;
    
    return this.httpClient.get<ExpenseModel>(getByIdUrl);
  }

  updateExpense(id: number, data: any): Observable<ExpenseModel> {
    const updateUrl = `${this.apiUrl}/expenses/updateExpense/${id}`;

    return this.httpClient.put<ExpenseModel>(updateUrl, data);
  }

  deleteExpense(id: number): Observable<any> {
    const deleteUrl = `${this.apiUrl}/expenses/deleteExpense/${id}`;
    
    return this.httpClient.delete(deleteUrl);
  }
}
