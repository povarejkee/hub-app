import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ITrustedPayments } from '@store/modules/trusted-payments/interfaces/ITrustedPayments';
import { Observable } from 'rxjs';

@Injectable()
export class TrustedPaymentsApiService {
  constructor(private http: HttpClient) {}

  public getTrustedPayments(): Observable<ITrustedPayments> {
    return this.http.get<ITrustedPayments>('@/trusted-payments');
  }

  public saveTrustedPayments(payments: ITrustedPayments): Observable<ITrustedPayments> {
    return this.http.put<ITrustedPayments>('@/trusted-payments', payments);
  }
}
