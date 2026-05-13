import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  Input,
  TemplateRef,
} from '@angular/core';
import { MatLegacySlideToggleChange as MatSlideToggleChange } from '@angular/material/legacy-slide-toggle';
import { TAdjustPosition } from '@core/types/state.types';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { FormSliderImports } from './imports/form-slider.imports';

@Component({
    selector: 'ng-form-slider',
    templateUrl: './form-slider.component.html',
    styleUrls: ['./form-slider.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: FormSliderImports,
    providers: [new FormControlProvider(FormSliderComponent)]
})
export class FormSliderComponent extends BaseFormControlComponent {
  @Input() public trueValue: any = true;
  @Input() public falseValue: any = null;
  @Input() public bold: boolean = false;
  @Input() public labelPosition: TAdjustPosition = 'after';

  @ContentChild('labelTpl', { read: TemplateRef })
  public labelTpl: TemplateRef<any>;

  public setValue(value: MatSlideToggleChange): void {
    this.value = value.checked ? this.trueValue : this.falseValue;
    this.onChange(this.value);
    this.detect();
  }

  public writeValue(value: any): void {
    this.value = value;
    this.detect();
  }
}
