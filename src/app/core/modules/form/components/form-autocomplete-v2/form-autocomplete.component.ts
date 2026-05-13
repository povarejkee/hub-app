import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostAttributeToken,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  TemplateRef,
} from '@angular/core';
import { BaseFormControlComponentV2 } from '@core/modules/form/classes/BaseFormControlComponentV2';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { FormAutocompleteImports } from '@core/modules/form/components/form-autocomplete-v2/imports';
import { MaskitoOptions } from '@maskito/core';
import { provideFormControl } from '@noda-lib/assets/tools';
import type { TuiStringHandler } from '@taiga-ui/cdk';

@Component({
  selector: 'ng-form-autocomplete',
  templateUrl: './form-autocomplete.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideFormControl(FormAutocompleteComponent)],
  imports: FormAutocompleteImports,
})
export class FormAutocompleteComponent extends BaseFormControlComponentV2 {
  protected locator: string = inject(new HostAttributeToken('data-locator'), { optional: true });

  protected readonly customTemplate: InputSignal<TemplateRef<any>> = input(null);
  protected readonly options: InputSignal<SelectOption[]> = input([]);
  protected readonly optionTemplate: InputSignal<TemplateRef<any>> = input(null);
  protected readonly activeOptionTemplate: InputSignal<TemplateRef<any>> = input(null);
  protected readonly stringify: InputSignal<TuiStringHandler<SelectOption>> = input(
    (item: SelectOption): string => item.title,
  );
  protected mask: InputSignal<MaskitoOptions> = input(null);
  /**
   * Key used to compare SelectOption.value when it's an object (e.g., 'id').
   * Typically not needed — value is usually a string.
   */
  protected readonly trackKey: InputSignal<string> = input(null);

  protected readonly blur: OutputEmitterRef<void> = output();

  protected readonly internalValue: Signal<SelectOption> = computed(() => {
    return this.options()?.find((option: SelectOption): boolean =>
      this.findSelectOptionByValue(option, this.value(), this.trackKey()),
    );
  });

  private findSelectOptionByValue(
    option: SelectOption,
    targetValue: any,
    trackKey?: string,
  ): boolean {
    if (trackKey) {
      return option.value?.[trackKey] === String(targetValue?.[trackKey]);
    }

    return option.value === String(targetValue);
  }

  protected onModelChange(chosenOption: SelectOption): void {
    if (chosenOption?.params && (chosenOption.params as any).isDisabled) {
      return;
    }
    this.setValue(chosenOption?.value);
  }

  protected readonly disabledHandler: (item: SelectOption) => boolean = (
    item: SelectOption,
  ): boolean => {
    return Boolean((item?.params as any)?.isDisabled);
  };

  protected onBlur(): void {
    this.onTouched();
    this.blur.emit();
  }
}
