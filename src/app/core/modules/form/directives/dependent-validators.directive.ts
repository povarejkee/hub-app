import { DestroyRef, Directive, inject, input, InputSignal, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormGroupDirective } from '@angular/forms';
import { distinctUntilChanged, startWith } from 'rxjs/operators';

import { TValidationDependency } from '../types/form.types';

@Directive({
  selector: '[ngDependentValidators]',
  standalone: true,
})
export class DependentValidatorsDirective implements OnInit {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private formGroupDirective: FormGroupDirective = inject(FormGroupDirective, { optional: true });

  protected validationRules: InputSignal<TValidationDependency[]> = input([], {
    alias: 'ngDependentValidators',
  });

  ngOnInit(): void {
    this.initializeValidationWatchers();
  }

  private initializeValidationWatchers(): void {
    const targetForm: FormGroup = this.formGroupDirective?.form;

    if (!targetForm || !this.validationRules().length) return;

    this.validationRules().forEach((validatorsMap: TValidationDependency) =>
      this.setupValidationWatcher(targetForm, validatorsMap),
    );
  }

  private setupValidationWatcher(
    targetForm: FormGroup,
    validatorsMap: TValidationDependency,
  ): void {
    const triggerControl: FormControl = targetForm.get(validatorsMap.triggerControl) as FormControl;

    if (!triggerControl) return;

    triggerControl.valueChanges
      .pipe(
        startWith(triggerControl.value),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(triggerControlValue => {
        this.applyDependentValidators(targetForm, triggerControlValue, validatorsMap);
      });
  }

  private applyDependentValidators(
    targetForm: FormGroup,
    triggerControlValue: unknown,
    validatorsMap: TValidationDependency,
  ): void {
    Object.entries(validatorsMap.dependentControls).forEach(([controlName, validatorFns]) => {
      const dependentControl: FormControl = targetForm.get(controlName) as FormControl;

      if (!dependentControl || !validatorFns) return;

      const shouldApplyValidators: boolean = validatorsMap.condition
        ? validatorsMap.condition(triggerControlValue)
        : Boolean(triggerControlValue);

      if (shouldApplyValidators) {
        dependentControl.addValidators(validatorFns);
      } else {
        dependentControl.removeValidators(validatorFns);
        dependentControl.setErrors(null);
      }

      dependentControl.updateValueAndValidity({ onlySelf: true, emitEvent: false });
    });
  }
}
