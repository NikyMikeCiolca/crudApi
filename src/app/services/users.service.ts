import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUser } from '../interfaces/iuser.interface';
import { lastValueFrom } from 'rxjs';

type IUserResponse = {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  results: IUser[];
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private httpClient = inject(HttpClient);
  private baseUrl = 'https://peticiones.online/api/users';

  async getAll(): Promise<IUser[]> {

    const response = await lastValueFrom(this.httpClient.get<IUserResponse>(this.baseUrl));

    return response.results;
  }

  async getById(id: string): Promise<IUser> {
    const response = await lastValueFrom(
      this.httpClient.get<IUser>(`${this.baseUrl}/${id}`)
    );
    console.log('respuesta API:', response);
    return response;
  }

  async delete(id: string): Promise<void> {
    return lastValueFrom(this.httpClient.delete<void>(`${this.baseUrl}/${id}`));
  }

  async create(user: Omit<IUser, '_id'>): Promise<IUser> {
    return lastValueFrom(this.httpClient.post<IUser>(this.baseUrl, user));
  }

  async update(id: string, user: Partial<IUser>): Promise<IUser> {
    return lastValueFrom(this.httpClient.put<IUser>(`${this.baseUrl}/${id}`, user));
  }

}
