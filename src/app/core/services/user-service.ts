import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { UpdateUserDto, UserModel } from '../models/user-model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private httpClient = inject(HttpClient);
  apiUrl = environment.apiUrl;

  getAllUsers(): Observable<UserModel[]> {
    const baseUrl = `${this.apiUrl}/users/getAllUsers`;
    
    return this.httpClient.get<UserModel[]>(baseUrl);
  }

  getUserById(id: number): Observable<UserModel> {
    const getByIdUrl = `${this.apiUrl}/users/getUserById/${id}`;

    return this.httpClient.get<UserModel>(getByIdUrl);
  }

  updateUser(id: number, userData: any): Observable<UpdateUserDto> {
    const updateUrl = `${this.apiUrl}/users/updateUser/${id}`;

    return this.httpClient.put<UpdateUserDto>(updateUrl, userData);
  }

  deleteUser(id: number): Observable<any> {
    const deactivateUrl = `${this.apiUrl}/users/deactivateUser/${id}`;
    
    return this.httpClient.put(deactivateUrl, {});
  }
}
