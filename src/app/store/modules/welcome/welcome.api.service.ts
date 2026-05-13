import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { Observable } from 'rxjs';

@Injectable()
export class WelcomeApiService {
  constructor(private http: HttpClient) {}

  public getWelcomeSteps(): Observable<IWelcomeStep[]> {
    return this.http.get<IWelcomeStep[]>('@/v1/onboarding');
  }
}
