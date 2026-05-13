import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';

import { PayoutsPaymentInstructionImports } from './imports/payouts-payment-instruction.imports';

@Component({
    selector: 'ng-payouts-payment-instruction',
    templateUrl: './payouts-payment-instruction.component.html',
    styleUrls: ['./payouts-payment-instruction.component.scss'],
    imports: PayoutsPaymentInstructionImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PayoutsPaymentInstructionComponent {
  @Output('close') private _close = new EventEmitter<void>();

  public close(): void {
    this._close.emit();
  }
}
