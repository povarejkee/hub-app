import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  signal,
  WritableSignal,
} from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { IWebsite } from '@core/interfaces/IWebsite';
import { getErrorMessageFromDB } from '@core/managers/helpers/get-error-message.helper';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { FormValidator, FormValueMessage, TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';

import { AddWebsiteFormComponentImports } from '../imports';

@Component({
  selector: 'ng-add-website-form',
  templateUrl: './add-website-form.component.html',
  styleUrls: ['./add-website-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: AddWebsiteFormComponentImports,
  providers: OverrideErrorStrategyProvider,
})
export class AddWebsiteFormComponent implements OnInit {
  private readonly fb: UntypedFormBuilder = inject(UntypedFormBuilder);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  protected form: UntypedFormGroup;

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  private readonly asyncValidation: AsyncValidation<['url']> = new AsyncValidation(['url']);

  protected readonly loading: InputSignal<boolean> = input.required();
  protected readonly formDisabled: InputSignal<boolean> = input.required();
  protected readonly header: InputSignal<string> = input('');

  protected readonly submitForm: OutputEmitterRef<IWebsite> = output<IWebsite>();

  private warningMessage: FormValueMessage[] = [
    new FormValueMessage('warning', '', 'Enter a website URL to add it to the list'),
  ];

  protected warnings: WritableSignal<FormValueMessage[]> = signal([]);

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      url: [
        null,
        [
          Validators.maxLength(80),
          FormValidator.pattern({
            pattern: NSFormPattern.get('url'),
            message: getErrorMessageFromDB('websiteUrlPattern'),
            optional: true,
          }),
          FormValidator.errorByValue(this.asyncValidation.getErrorsSignal('url')),
        ],
      ],
    });
  }

  protected onKeyUp(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.setWarning();

      return;
    }

    const isControlKey: boolean = event.key.length > 1 || event.key === ' ';

    if (!isControlKey) {
      this.warnings.set([]);
    }
  }

  private setWarning(): void {
    if (!this.form.value.url) {
      this.urlControl.setValue('');
      this.warnings.set(this.warningMessage);
    }
  }

  protected onFocusChange(focused: boolean): void {
    if (!focused && !this.form.value.url) {
      this.warnings.set([]);
    }
  }

  protected submit(): void {
    const isSubmitDisabled: boolean =
      this.form.invalid || this.formDisabled() || !this.form.value.url;

    this.setWarning();

    if (!isSubmitDisabled) {
      this.submitForm.emit(this.form.value);

      return;
    }

    this.showControlErrors();
  }

  public initializeAsyncErrors(errors: HttpErrorResponse): void {
    this.asyncValidation.initializeErrors(errors, this.form);
  }

  public reset(): void {
    this.clearAsyncErrors();
    this.resetForm();
    this.hideControlErrors();
    this.warnings.set([]);
  }

  private clearAsyncErrors(): void {
    this.asyncValidation.clearErrors();
  }

  private resetForm(): void {
    this.form.reset();
  }

  private showControlErrors(): void {
    this.overrideErrorStrategyService.setError();
    this.urlControl.updateValueAndValidity();
  }

  private hideControlErrors(): void {
    this.overrideErrorStrategyService.resetError();
  }

  protected get urlControl(): AbstractControl {
    return this.form.controls.url;
  }

  public get isFormDirty(): boolean {
    return this.form?.dirty;
  }
}
