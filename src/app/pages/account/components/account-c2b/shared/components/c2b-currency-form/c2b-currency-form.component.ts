import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { UntypedFormArray, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Cache } from '@noda-lib/utils/decorators';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { map, Observable } from 'rxjs';

import { clearSortCodeValidationError } from '../../handlers/c2b.shared.handlers';
import { C2BCurrencyFormDataService } from '../c2b-currency-forms/services/c2b-currency-forms.data.service';
import { C2BCurrencyFormsDataFlags } from '../c2b-currency-forms/states/c2b-currency-forms.data.flags';
import {
  TC2BCurrencyFormOption,
  TC2BCurrencyFormOptionMessage,
  TC2BCurrencyFormsStage,
} from '../c2b-currency-forms/types/c2b-currency-forms.types';
import { C2BCurrencyFormImports } from './imports/c2b-currency-form.imports';

@Component({
  selector: 'ng-c2b-currency-form',
  templateUrl: './c2b-currency-form.component.html',
  styleUrls: ['./c2b-currency-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: C2BCurrencyFormImports,
})
export class C2BCurrencyFormComponent implements OnDestroy, OnInit {
  public approveCheckbox: UntypedFormControl = new UntypedFormControl(false);
  public dataFlags: C2BCurrencyFormsDataFlags = this.dataService.getFullState('flags');

  @Input('index') public index: number;
  @Input('stage') public stage: TC2BCurrencyFormsStage;
  @Input('merchant') public merchant: IMerchant;
  @Input('currencyForm')
  public currencyForm: UntypedFormGroup;
  @Input('mainForm') public mainForm: UntypedFormGroup;
  @Input('pickErrorsCb')
  public pickErrorsCb: (formControlNames: string[], index: number) => Observable<string[]>;
  @Input('formSettings')
  public formSettings: TC2BCurrencyFormOption;

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: C2BCurrencyFormDataService,
  ) {}

  @Cache(true)
  public pickControlErrorsFromArray(
    formControlName: string,
    formControls: string[],
    asyncValidation: boolean,
    index: number,
  ): Observable<string[]> {
    if (!asyncValidation) {
      return null;
    }

    return this.pickErrorsCb(formControls, index).pipe(
      map((errors: string[]) => clearSortCodeValidationError(errors, formControlName)),
    );
  }

  ngOnInit(): void {
    this.addApproveCheckBox();
  }

  ngOnDestroy(): void {
    this.removeApproveCheckBox();
  }

  public addMessages(messages: TC2BCurrencyFormOptionMessage[]): void {
    const isExistMessage: boolean = Boolean(messages.length);
    this.formSettings.params.messages = messages;

    if (isExistMessage) {
      this.addApproveRequiredValidator();
    } else {
      this.removeApproveRequiredValidator();
    }

    this.cdr.detectChanges();
  }

  public resetMessages(): void {
    this.formSettings.params.messages = null;
    this.removeApproveRequiredValidator();
    this.cdr.detectChanges();
  }

  private addApproveRequiredValidator(): void {
    if (!this.isExistRequiredValidator) {
      this.approveCheckbox.addValidators(Validators.requiredTrue);
      this.approveCheckbox.updateValueAndValidity();
    }
  }

  private removeApproveRequiredValidator(): void {
    if (this.isExistRequiredValidator) {
      this.approveCheckbox.removeValidators(Validators.requiredTrue);
      this.approveCheckbox.updateValueAndValidity();
    }
  }

  private addApproveCheckBox(): void {
    this.approveArrayControl.insert(this.index, this.approveCheckbox);
    this.approveArrayControl.updateValueAndValidity();
  }

  private removeApproveCheckBox(): void {
    this.approveArrayControl.removeAt(this.index);
    this.approveArrayControl.updateValueAndValidity();
  }

  public useLegalName(isUseLegalName: boolean): void {
    const beneficiaryName: string = isUseLegalName ? this.merchant.name : null;

    this.currencyForm.patchValue({ beneficiaryName });
    this.currencyForm.markAsTouched();
    this.currencyForm.markAsDirty();
  }

  private get isExistRequiredValidator(): boolean {
    return Boolean(this.approveCheckbox.hasValidator(Validators.requiredTrue));
  }

  private get approveArrayControl(): UntypedFormArray {
    return this.mainForm.get('approve') as UntypedFormArray;
  }
}
