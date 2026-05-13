import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { TrustedPaymentsDataFlags } from '@page/trusted-payments/states/trusted-payments.data.flags';
import { TTrustedPaymentsActions } from '@page/trusted-payments/types/trusted-payments.types';
import { ITrustedPayments } from '@store/modules/trusted-payments/interfaces/ITrustedPayments';
import { TrustedPaymentsController } from '@store/modules/trusted-payments/trusted-payments.controller';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class TrustedPaymentsDataService extends ExtendsFactory(
  State({ flags: TrustedPaymentsDataFlags }),
  ServiceManager<TFullManagers, TTrustedPaymentsActions, TrustedPaymentsDataService>(),
) {
  public trustedPayments$: BehaviorSubject<ITrustedPayments> =
    new BehaviorSubject<ITrustedPayments>(null);

  constructor(private trustedPaymentsController: TrustedPaymentsController) {
    super();
  }

  public getTrustedPayments(): void {
    const next = (payments: ITrustedPayments) => {
      this.emitToStream('trustedPayments$', payments);
      this.action(new ServiceAction('get-trusted-payments', payments));
    };

    this.trustedPaymentsController.getTrustedPayments().pipe(this.untilDestroyed()).subscribe(next);
  }

  public saveTrustedPayments(payments: ITrustedPayments): void {
    this.setState('flags', 'isSavingForm', true);

    const next = (payments: ITrustedPayments): void => {
      this.setState('flags', 'isSavingForm', false);
      this.emitToStream('trustedPayments$', payments);
      this.action(new ServiceAction('save-trusted-payments'));
    };

    this.trustedPaymentsController
      .saveTrustedPayments(payments)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public destroy(): void {
    this.resetStreams(['trustedPayments$']);
    this.resetStates(['flags']);
    this.unsubscribe();
  }
}
