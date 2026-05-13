import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

import { MerchantsItemC2BBankStatementComponent } from '../../merchants-item-c2b-bank-statement/merchants-item-c2b-bank-statement.component';
import { MerchantsItemC2BFormComponent } from '../../merchants-item-c2b-form/merchants-item-c2b-form.component';
import { MerchantsItemC2BSettingsComponent } from '../../merchants-item-c2b-settings/merchants-item-c2b-settings.component';
import { MerchantsItemC2BStartComponent } from '../../merchants-item-c2b-start/merchants-item-c2b-start.component';

export const MerchantsItemC2BImports: Type<unknown>[] = [
  MerchantsItemC2BBankStatementComponent,
  MerchantsItemC2BSettingsComponent,
  MerchantsItemC2BFormComponent,
  MerchantsItemC2BStartComponent,
  DeactivateDirective,
  BooleanPipe,
  AsyncPipe,
  LoaderDirective,
];
