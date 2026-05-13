import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ListOption } from '@core/classes/ListOption';
import { getDataFromDB } from '@noda-lib/utils/db';
import { condition, isEqual, isNotNullish } from '@noda-lib/utils/handlers';
import { ApiHub, ConnectionRef, useApiHub } from '@noda-lib/utils/http';
import { isNodaBankAccount } from '@page/account/components/account-c2b/shared/handlers/c2b.shared.handlers';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import { IAccountBank } from '@store/modules/account/interfaces/IAccountBankSettings';
import { IC2BAccountData, IContract } from '@store/modules/contract/interfaces/IContract';

import { IContractBankAccountOptions } from '../../interfaces/IContractBankAccountOptions';
import { TAccountOptions } from '../../types/bank-account.types';
import {
  TMerchantsItemContractBankAccountForm,
  TMerchantsItemContractBankAccountFormControl,
} from '../../types/contract.types';
import { MerchantsItemContractBankAccountImports } from './imports/merchants-item-contract-bank-account.imports';

@Component({
  selector: 'ng-merchants-item-contract-bank-account',
  templateUrl: './merchants-item-contract-bank-account.component.html',
  styleUrls: ['./merchants-item-contract-bank-account.component.scss'],
  imports: MerchantsItemContractBankAccountImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractBankAccountComponent implements OnInit {
  private fb: UntypedFormBuilder = inject(UntypedFormBuilder);

  private contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub);

  public saveContractRef: ConnectionRef = this.contractApiHub.saveContract$.connect({
    next: (): void => this.afterSaveContract(),
  });

  public form: UntypedFormGroup;

  public options: IContractBankAccountOptions;

  private bankAccountFields: TMerchantsItemContractBankAccountForm = getDataFromDB(
    MerchantsItemContractDb,
    [
      'bank-account-fields',
    ],
  );
  public formFields: ListOption<null, TMerchantsItemContractBankAccountFormControl, string>[] = [];

  ngOnInit(): void {
    this.getOptions();
    this.initForm();

    this.formFields = this.bankAccountFields[this.options.currency];
  }

  private afterSaveContract(): void {
    this.getOptions();
    this.form.patchValue(this.options);
    this.formFields = this.bankAccountFields[this.options.currency];
  }

  private getOptions(): void {
    this.options = {
      ...this.initAcceptedOption(),
      ...this.initAccountOptions(),
    };
  }

  private initAccountOptions(): TAccountOptions {
    const contract: IContract = this.contractApiHub.getContract$.value();

    const options: TAccountOptions = Object.entries(
      contract.c2BAccountData.account || ({} as IAccountBank),
    ).reduce(
      (
        acc: TAccountOptions,
        [
          key,
          value,
        ]: [
          string,
          keyof IAccountBank,
        ],
      ) => {
        if (isNotNullish(value)) {
          return {
            ...acc,
            [key]: value,
          };
        }

        return acc;
      },
      // eslint-disable-next-line @typescript-eslint/prefer-reduce-type-parameter
      {} as TAccountOptions,
    );

    return options;
  }

  private initAcceptedOption(): Pick<IContractBankAccountOptions, 'accountStatus'> {
    const contract: IContract = this.contractApiHub.getContract$.value();
    const { accountStatus }: IC2BAccountData = contract.c2BAccountData;
    const status: string = condition(isNodaBankAccount(accountStatus), 'NODA', 'Merchant');

    const option: Pick<IContractBankAccountOptions, 'accountStatus'> = {
      accountStatus: condition(
        isEqual(accountStatus, EnAccountBankSettingsValue.NotSet),
        null,
        status,
      ),
    };

    return option;
  }

  private initForm(): void {
    this.form = this.fb.group({
      accountStatus: [null],
      beneficiaryName: [null],
      currency: [null],
      iban: [null],
      sortCode: [null],
      routingNumber: [null],
      bankInstitutionNumber: [null],
      transitNumber: [null],
      accountNumber: [null],
      taxId: [null],
      accountName: [null],
    });

    this.form.patchValue(this.options);
  }
}
