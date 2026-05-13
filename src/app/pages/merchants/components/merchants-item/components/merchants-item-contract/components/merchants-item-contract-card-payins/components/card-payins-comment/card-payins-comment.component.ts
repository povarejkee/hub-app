import { ChangeDetectionStrategy, Component, inject, input, InputSignal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { TSettlementFeesAsyncValidationProperties } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { CardPayinsCommentImports } from './imports';

@Component({
  selector: 'ng-card-payins-comment',
  templateUrl: './card-payins-comment.component.html',
  styleUrls: ['./card-payins-comment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardPayinsCommentImports,
  viewProviders: [ControlContainerProvider],
})
export class CardPayinsCommentComponent extends BaseControlContainerComponent<string> {
  private fb: FormBuilder = inject(FormBuilder);

  protected readonly commentMaxLength: number = 150;

  protected asyncValidation: InputSignal<
    AsyncValidation<TSettlementFeesAsyncValidationProperties>
  > = input.required();

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.control(null, [
        Validators.maxLength(this.commentMaxLength),
        AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('comment')),
      ]),
    );
  }
}
