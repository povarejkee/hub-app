import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { AbstractControl, NgControl } from '@angular/forms';
import { BaseFormControlComponentV2 } from '@core/modules/form/classes/BaseFormControlComponentV2';
import { provideFormControl } from '@noda-lib/assets/tools';
import { TCardChip } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { CardTypeChipImports } from './imports';

@Component({
  selector: 'ng-card-type-chip',
  templateUrl: './card-type-chip.component.html',
  styleUrls: ['./card-type-chip.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardTypeChipImports,
  providers: [provideFormControl(CardTypeChipComponent)],
})
export class CardTypeChipComponent
  extends BaseFormControlComponentV2<string[]>
  implements AfterViewInit {
  protected readonly injector: Injector = inject(Injector);

  private formControl: AbstractControl;

  protected readonly checked: Signal<boolean> = computed(() =>
    this.value()?.includes(this.cardChip().option),
  );

  protected cardChip: InputSignal<TCardChip> = input.required();

  ngAfterViewInit(): void {
    const ngControl: NgControl = this.injector.get(NgControl);

    this.formControl = ngControl.control;
  }

  protected onCheckboxChange(e: Event): void {
    const checked: boolean = (e.target as HTMLInputElement).checked;
    const value: string[] = this.formControl.value;
    const option: string = this.cardChip().option;

    const newValue = checked ? [...value, option] : value?.filter(v => v !== option);

    this.setValue(newValue);
    this.onTouched();
  }
}
