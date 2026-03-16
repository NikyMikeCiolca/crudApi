import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUser } from '../interfaces/iuser.interface';
import { lastValueFrom } from 'rxjs';

type IUsersResponse = {
  count: number;
  results: IUser[];
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private httpClient = inject(HttpClient);
  private baseUrl = 'https://peticiones.online/api/users';

  async getAll(): Promise<IUser[]> {

    const response = await lastValueFrom(
      this.httpClient.get<IUsersResponse>(this.baseUrl)
    );

    return response.results;

  }

  getById(id: number): Promise<IUser> {
    return lastValueFrom(
      this.httpClient.get<IUser>(`${this.baseUrl}/${id}`)
    );
  }

}
