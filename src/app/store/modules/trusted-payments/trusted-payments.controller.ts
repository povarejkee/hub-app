import { Injectable } from '@angular/core';
import { ITrustedPayments } from '@store/modules/trusted-payments/interfaces/ITrustedPayments';
import { TrustedPaymentsApiService } from '@store/modules/trusted-payments/trusted-payments.api.service';
import { Observable } from 'rxjs';

@Injectable()
export class TrustedPaymentsController {
  constructor(private trustedPaymentsService: TrustedPaymentsApiService) {}

  public getTrustedPayments(): Observable<ITrustedPayments> {
    return this.trustedPaymentsService.getTrustedPayments();
  }

  public saveTrustedPayments(payments: ITrustedPayments): Observable<ITrustedPayments> {
    return this.trustedPaymentsService.saveTrustedPayments(payments);
  }
}
