import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostAttributeToken,
  inject,
  input,
  InputSignal,
  Signal,
  signal,
  TemplateRef,
  WritableSignal,
} from '@angular/core';
import { BaseFormControlComponentV2 } from '@core/modules/form/classes/BaseFormControlComponentV2';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { provideFormControl } from '@noda-lib/assets/tools';
import type { TuiStringHandler } from '@taiga-ui/cdk';
import { TUI_DEFAULT_MATCHER, tuiPure } from '@taiga-ui/cdk';

import { FormMultipleSelectImports } from './imports/form-multiple-select.imports';

@Component({
  selector: 'ng-form-multiple-select',
  templateUrl: './form-multiple-select.component.html',
  providers: [provideFormControl(FormMultipleSelectComponent)],
  imports: FormMultipleSelectImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMultipleSelectComponent extends BaseFormControlComponentV2 {
  protected locator: string = inject(new HostAttributeToken('data-locator'), { optional: true });

  public search: WritableSignal<string> = signal('');

  protected readonly options: InputSignal<SelectOption[]> = input([]);
  protected readonly stringify: InputSignal<TuiStringHandler<SelectOption>> = input(
    (item: SelectOption): string => item.title,
  );
  protected readonly optionTemplate: InputSignal<TemplateRef<any>> = input(null);
  /**
   * Key used to compare SelectOption.value when it's an object (e.g., 'id').
   * Typically not needed — value is usually a string.
   */
  protected readonly trackKey: InputSignal<string> = input(null);

  protected readonly internalValue: Signal<SelectOption[]> = computed(() => {
    return this.options()?.filter((option: SelectOption): boolean =>
      this.findSelectOptionsByValue(option, this.value(), this.trackKey()),
    );
  });

  @tuiPure
  protected filter(options: SelectOption[], search: string | null): readonly SelectOption[] {
    return options.filter((item: SelectOption): boolean =>
      TUI_DEFAULT_MATCHER(item.title, search || ''),
    );
  }

  protected readonly disabledHandler: (item: SelectOption) => boolean = (
    item: SelectOption,
  ): boolean => {
    return Boolean((item?.params as any)?.isDisabled);
  };

  private findSelectOptionsByValue(
    option: SelectOption,
    targetValue: any[],
    trackKey?: string,
  ): boolean {
    if (trackKey) {
      return targetValue?.some(valueItem => valueItem?.[trackKey] === option.value?.[trackKey]);
    }

    return targetValue?.includes(option.value);
  }

  protected onModelChange(chosenOptions: SelectOption[]): void {
    const filtered: SelectOption[] = (chosenOptions || []).filter(
      (option: SelectOption) => !this.disabledHandler(option),
    );
    const value: any[] = filtered.map((option: SelectOption) => option.value);
    this.setValue(value);
  }
}
