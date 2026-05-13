import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BackComponent } from '@core/modules/components/components/back/back.component';
import { FormRadioComponent } from '@core/modules/form/components/form-radio/form-radio.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { EqualPipe } from '@noda-lib/utils/pipes';

import { MerchantsItemC2BCurrenciesComponent } from '../../merchants-item-c2b-currencies/merchants-item-c2b-currencies.component';
import { MerchantsItemC2BNotificationComponent } from '../../merchants-item-c2b-notification/merchants-item-c2b-notification.component';
import { MerchantsItemC2BSettlementsComponent } from '../../merchants-item-c2b-settlements/merchants-item-c2b-settlements.component';

export const MerchantsItemC2BFormImports: Type<unknown>[] = [
  MerchantsItemC2BCurrenciesComponent,
  MerchantsItemC2BSettlementsComponent,
  DisabledDirective,
  FormRadioComponent,
  ReactiveFormsModule,
  MerchantsItemC2BNotificationComponent,
  BackComponent,
  EqualPipe,
  DeactivateDirective,
];
