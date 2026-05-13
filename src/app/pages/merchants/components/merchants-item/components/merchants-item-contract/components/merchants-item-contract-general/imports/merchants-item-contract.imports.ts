import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

import { MerchantsItemContractConfirmModalComponent } from '../../merchants-item-contract-confirm-modal/merchants-item-contract-confirm-modal.component';
import { MerchantsItemContractGeneralDataComponent } from '../../merchants-item-contract-general-data/merchants-item-contract-general-data.component';
import { MerchantsItemContractHistoryComponent } from '../../merchants-item-contract-history/merchants-item-contract-history.component';
import { MerchantsItemContractPayinsComponent } from '../../merchants-item-contract-payins/merchants-item-contract-payins.component';
import { MerchantsItemContractPayoutsComponent } from '../../merchants-item-contract-payouts/merchants-item-contract-payouts.component';
import { MerchantsItemContractPrimaryCurrencyComponent } from '../../merchants-item-contract-primary-currency/merchants-item-contract-primary-currency.component';

export const MerchantsItemContractImports: Type<unknown>[] = [
  MerchantsItemContractConfirmModalComponent,
  ShadowComponent,
  MerchantsItemContractHistoryComponent,
  ButtonComponent,
  MerchantsItemContractPayoutsComponent,
  MatButtonModule,
  MerchantsItemContractPayinsComponent,
  MerchantsItemContractPrimaryCurrencyComponent,
  MerchantsItemContractGeneralDataComponent,
  FormDisabledDirective,
  DeactivateDirective,
  AsyncPipe,
  LoaderDirective,
  ReactiveFormsModule,
];
