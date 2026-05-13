import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { TC2BCurrencyFormOptionMessage } from '../c2b-currency-forms/types/c2b-currency-forms.types';
import { C2BCurrencyFormMessageImports } from './imports/c2b-currency-form-message.imports';

@Component({
    selector: 'ng-c2b-currency-form-message',
    templateUrl: './c2b-currency-form-message.component.html',
    styleUrls: ['./c2b-currency-form-message.component.scss'],
    imports: C2BCurrencyFormMessageImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class C2BCurrencyFormMessageComponent {
  @Input()
  public message: TC2BCurrencyFormOptionMessage;
}
