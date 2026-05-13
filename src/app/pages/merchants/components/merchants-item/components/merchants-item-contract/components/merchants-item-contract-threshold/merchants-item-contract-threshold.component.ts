import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component, computed,
  DestroyRef,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef, Signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { isJSType } from '@noda-lib/utils/handlers';

import { MerchantsItemContractThresholdImports } from './imports/merchants-item-contract-threshold.imports';

@Component({
  selector: 'ng-merchants-item-contract-threshold',
  templateUrl: './merchants-item-contract-threshold.component.html',
  styleUrls: ['./merchants-item-contract-threshold.component.scss'],
  imports: MerchantsItemContractThresholdImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractThresholdComponent implements OnInit, AfterViewInit {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

  protected onlyOne: Signal<boolean> = computed(() =>
    this.isFirst() && this.isLast(),
  );

  protected form: InputSignal<UntypedFormControl> = input(null);
  protected index: InputSignal<number> = input(null);
  protected isFirst: InputSignal<boolean> = input(false);
  protected isLast: InputSignal<boolean> = input(false);
  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  protected delete: OutputEmitterRef<void> = output();
  protected focusout: OutputEmitterRef<void> = output();

  ngOnInit(): void {
    this.addValidators();
    this.subscribeOnValuesChangesThresholds();
    this.listenPrimaryCurrencyChange();
  }

  ngAfterViewInit(): void {
    this.update();
  }

  public get primaryCurrency(): string {
    return this.form().parent.parent.parent.get('primaryCurrency').value.primaryCurrency;
  }

  public listenPrimaryCurrencyChange(): void {
    this.form()
      .parent.parent.parent.get('primaryCurrency')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.cdr.detectChanges());
  }

  public deleteThreshold(): void {
    this.setSameLowerValue();

    this.delete.emit();
    this.form().markAsDirty();
  }

  private setSameLowerValue(): void {
    const formArray = this.form().get('lowerThreshold').parent.parent as UntypedFormArray;

    const prevForm = formArray.at(this.index() - 1) as UntypedFormGroup;
    const nextForm = formArray.at(this.index() + 1) as UntypedFormGroup;

    if (prevForm && nextForm) {
      nextForm.get('lowerThreshold').patchValue(prevForm.get('upperThreshold').value);
    }
  }

  public update(): void {
    // todo потом забрать у Макса из form.handlers подходящую функцию
    this.form().get('lowerThreshold').updateValueAndValidity({ emitEvent: false });

    this.form().get('upperThreshold').updateValueAndValidity({ emitEvent: false });

    this.cdr.detectChanges();
  }

  private addValidators(): void {
    this.form().get('lowerThreshold').addValidators([this.lowerThresholdGreaterValidator()]);

    this.form().get('upperThreshold').addValidators([this.upperThresholdLessValidator()]);
  }

  private subscribeOnValuesChangesThresholds(): void {
    this.form()
      .get('lowerThreshold')
      .valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value: number) => {
        const formArray = this.form().get('lowerThreshold').parent.parent as UntypedFormArray;

        const prevForm = formArray.at(this.index() - 1) as UntypedFormGroup;

        if (prevForm) {
          prevForm.get('upperThreshold').setValue(value, { emitEvent: false });
        }
      });

    this.form()
      .get('upperThreshold')
      .valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value: number) => {
        const formArray = this.form().get('upperThreshold').parent.parent as UntypedFormArray;

        const nextForm = formArray.at(this.index() + 1) as UntypedFormGroup;

        if (nextForm) {
          nextForm.get('lowerThreshold').setValue(value, { emitEvent: false });
        }
      });
  }

  public updatedValidation(): void {
    this.focusout.emit();
  }

  private lowerThresholdGreaterValidator(): ValidatorFn {
    return ({ value }: AbstractControl): ValidationErrors => {
      const { value: upperThresholdValue }: AbstractControl = this.form().get('upperThreshold');

      const areNumbers: boolean =
        isJSType(value, 'number') && isJSType(upperThresholdValue, 'number');

      const notFirstAndLast: boolean = !this.isFirst() && !this.isLast();
      const errorCondition: boolean = areNumbers && notFirstAndLast && value >= upperThresholdValue;

      if (errorCondition) {
        return { lowerThresholdGreater: true };
      }

      return null;
    };
  }

  private upperThresholdLessValidator(): ValidatorFn {
    return ({ value }: AbstractControl): ValidationErrors => {
      const { value: lowerThresholdValue }: AbstractControl = this.form().get('lowerThreshold');

      const areNumbers: boolean =
        isJSType(value, 'number') && isJSType(lowerThresholdValue, 'number');

      const notFirstAndLast: boolean = !this.isFirst() && !this.isLast();
      const errorCondition: boolean = areNumbers && notFirstAndLast && value <= lowerThresholdValue;

      if (errorCondition) {
        return { upperThresholdLess: true };
      }

      return null;
    };
  }
}
