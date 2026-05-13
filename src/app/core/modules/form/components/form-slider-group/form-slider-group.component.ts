import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  Input,
  TemplateRef,
} from '@angular/core';
import { TAdjustPosition } from '@core/types/state.types';
import { isNotNullish } from '@noda-lib/utils/handlers';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { SliderOption } from '../../classes/SliderOption';
import { FormSliderGroupImports } from './imports/form-slider-group.imports';

@Component({
  selector: 'ng-form-slider-group',
  templateUrl: './form-slider-group.component.html',
  styleUrls: ['./form-slider-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: FormSliderGroupImports,
  providers: [new FormControlProvider(FormSliderGroupComponent)],
})
export class FormSliderGroupComponent extends BaseFormControlComponent {
  @Input() public falseValue: any = null;
  @Input() public options: SliderOption[] = [];
  @Input() public multiple: boolean = true;
  @Input() public direction: 'column' | 'row' = 'row';
  @Input() public labelPosition: TAdjustPosition = 'after';
  @Input() public bold: boolean = false;
  @Input() public gap: number | string = 10;
  @Input() public disabledOptionCb: (opt: SliderOption) => boolean;

  override value: any[] = this.falseValue;

  @ContentChild('optionTpl', { read: TemplateRef })
  public optionTpl: TemplateRef<any>;

  public setValue(optionValue: any): void {
    const isRemoveValue: boolean = this.isExistOptionValue(optionValue);
    this.value = isRemoveValue ? this.remove(optionValue) : this.add(optionValue);

    this.onChange(this.value);
    this.detect();
  }

  public isExistOptionValue(optionValue: any): boolean {
    return Boolean(this.value) && this.value.includes(optionValue);
  }

  public add(optionValue: any): any[] {
    switch (this.multiple) {
      case true: {
        const value: any[] = isNotNullish(this.value) ? this.value : [];

        return value.concat(optionValue);
      }
      case false: {
        return [optionValue];
      }
    }
  }

  public remove(optionValue: any): any[] {
    const value = this.value.filter(v => v !== optionValue);

    return value.length ? value : this.falseValue;
  }

  public writeValue(value: any): void {
    this.value = value;
    this.detect();
  }

  public isDisabledOption(option: SliderOption): boolean {
    const isDisabledOption: boolean =
      Boolean(this.disabledOptionCb) && this.disabledOptionCb(option);

    return this.disabled || isDisabledOption;
  }
}
