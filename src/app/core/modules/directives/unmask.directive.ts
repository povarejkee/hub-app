import { AfterViewInit, Directive, inject, input, InputSignal } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { MaskitoDirective } from '@maskito/angular';
import { maskitoTransform } from '@maskito/core';
import { identity } from 'rxjs';

interface IExtendedValueAccessor extends ControlValueAccessor {
  onChange?: (value: any) => void;
}

@Directive({
  standalone: true,
  selector: '[maskito][ngUnmaskHandler]',
})
export class UnmaskDirective implements AfterViewInit {
  private readonly ngControl: NgControl = inject(NgControl, { self: true });
  private readonly maskitoDirective: MaskitoDirective = inject(MaskitoDirective);

  public ngUnmaskHandler: InputSignal<(value: string) => any> = input(identity);
  public maskHandler: InputSignal<(value: any) => string> = input(value =>
    this.maskitoDirective.options
      ? maskitoTransform(String(value), this.maskitoDirective.options)
      : value,
  );

  ngAfterViewInit(): void {
    this.extendValueAccessor();
  }

  private extendValueAccessor(): void {
    if (!this.accessor) {
      console.error('No value accessor found for the control');

      return;
    }

    const extendedAccessor: IExtendedValueAccessor = this.accessor as IExtendedValueAccessor;

    this.overrideOnChange(extendedAccessor);
    this.overrideWriteValue(extendedAccessor);
  }

  private overrideOnChange(extendedAccessor: IExtendedValueAccessor): void {
    const originalOnChange: (value: any) => void = extendedAccessor.onChange;

    extendedAccessor.onChange = (value: string): void => {
      if (originalOnChange) {
        originalOnChange(this.ngUnmaskHandler()(value));
      }
    };
  }

  private overrideWriteValue(extendedAccessor: IExtendedValueAccessor): void {
    const originalWriteValue: (value: any) => void =
      extendedAccessor.writeValue.bind(extendedAccessor);

    extendedAccessor.writeValue = (value: any): void =>
      originalWriteValue(this.maskHandler()(value));
  }

  private get accessor(): ControlValueAccessor | null {
    return this.ngControl.valueAccessor;
  }
}
