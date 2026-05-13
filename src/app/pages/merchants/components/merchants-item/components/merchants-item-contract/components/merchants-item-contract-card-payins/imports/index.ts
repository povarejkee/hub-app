import { Provider, Type } from '@angular/core';
import { LoaderV2Directive } from '@core/modules/directives/loader-v2.directive';
import { NoLeadingSpaceDirective } from '@core/modules/directives/no-leading-space.directive';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { ActionsBlockComponent } from '@core/ui/actions-block/actions-block.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { DialogComponent } from '@core/ui/dialog/dialog.component';
import { AssetsFormModule, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { provideApiHub } from '@noda-lib/utils/http';
import { CardPayinsCommentComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/card-payins-comment/card-payins-comment.component';
import { CardPayinsContractComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/card-payins-contract/card-payins-contract.component';
import { CardPayinsFixedFeesComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/card-payins-fixed-fees/card-payins-fixed-fees.component';
import { CardPayinsSettlementFeesComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/card-payins-settlement-fees/card-payins-settlement-fees.component';
import { TuiButton, TuiDialog } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';
import { TuiTextareaModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

import { CardPayinsSettlementSettingsComponent } from '../components/card-payins-settlement-settings/card-payins-settlement-settings.component';

export const MerchantsItemContractCardPayinsImports: Type<unknown>[] = [
  ActionsBlockComponent,
  AssetsFormModule,
  CardPayinsCommentComponent,
  CardPayinsContractComponent,
  CardPayinsFixedFeesComponent,
  CardPayinsSettlementFeesComponent,
  CardPayinsSettlementSettingsComponent,
  DeactivateDirective,
  DialogComponent,
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  LoaderV2Directive,
  NoLeadingSpaceDirective,
  TuiButton,
  TuiButtonLoading,
  TuiTextareaModule,
  TuiTextfieldControllerModule,
  TuiDialog,
];

export const MerchantsItemContractCardPayinsProviders: Provider[] = [
  OverrideErrorStrategyProvider,
];
