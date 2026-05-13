import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  Input,
  OnInit,
  TemplateRef,
} from '@angular/core';
import { TAdjustPosition } from '@core/types/state.types';
import { Cache } from '@noda-lib/utils/decorators';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { RadioOption } from '../../classes/RadioOption';
import { TControlErrorModule } from '../../types/form.types';
import { FormRadioImports } from './imports/form-radio.imports';

@Component({
    selector: 'ng-form-radio',
    templateUrl: './form-radio.component.html',
    styleUrls: ['./form-radio.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: FormRadioImports,
    providers: [new FormControlProvider(FormRadioComponent)]
})
export class FormRadioComponent extends BaseFormControlComponent implements OnInit {
  @Input() public isTest: boolean = false;

  @Input('label') public label: string = null;
  @Input('options') public options: RadioOption[] = [];
  @Input('required') public required: boolean = false;
  @Input('checkedOptionClass') public checkedOptionClass: string = 'checked-radio-option';
  @Input('buttonsGap') public buttonsGap: string = '10px';
  @Input('direction') public direction: 'column' | 'row' = 'row';
  @Input('labelPosition') public labelPosition: TAdjustPosition = 'after';
  @Input('labelDirection') public labelDirection: 'column' | 'row' = 'row';
  @Input('errorModule') override errorModule: TControlErrorModule = 'form-radio';
  @Input('disabledOptionCb') public disabledOptionCb: (opt: RadioOption) => boolean;

  @ContentChild('radioBtnAfterDetailsTpl', { read: TemplateRef })
  public radioBtnAfterDetailsTpl: TemplateRef<RadioOption & any>;

  ngOnInit(): void {
    super.ngOnInit();
  }

  public setValue(value: boolean): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
    this.detect();
  }

  writeValue(value: unknown): void {
    this.value = value;
    this.detect();
  }

  @Cache()
  public isCheckedOption(isChecked: boolean) {
    const { checkedOptionClass } = this;

    return {
      [checkedOptionClass]: isChecked,
    };
  }

  public isDisabledOption(option: RadioOption): boolean {
    if (this.disabledOptionCb) {
      return this.disabledOptionCb(option);
    }

    return this.disabled;
  }

  public get isInvalidControl(): boolean {
    return this.errorStrategy === 'default' && this.formControl?.invalid;
  }
}
