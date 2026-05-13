import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ICallingCode } from './interfaces/ICallingCode';
import { IUser } from './interfaces/IUser';
import { IUserContacts } from './interfaces/IUserContacts';

@Injectable()
export class UsersApiService {
  constructor(private http: HttpClient) {}

  public getCallingCodes(url: string = '@/users/callingCodes'): Observable<ICallingCode[]> {
    return this.http.get<ICallingCode[]>(url);
  }

  public saveContacts(contacts: IUserContacts): Observable<void> {
    return this.http.post<void>('@/users/contact', contacts);
  }

  public getCurrentUser(): Observable<IUser> {
    return this.http.get<IUser>('@/users/current');
  }
}
