import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { StatusCircleComponent } from '@core/modules/components/components/status-circle/status-circle.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { ConditionPipe, FilterPipe } from '@noda-lib/utils/pipes';

import { MerchantsItemCountriesListComponent } from '../../merchants-item-countries-list/merchants-item-countries-list.component';

export const MerchantsItemCountriesImports: Type<unknown>[] = [
  ButtonComponent,
  MerchantsItemCountriesListComponent,
  StatusCircleComponent,
  FilterPipe,
  ConditionPipe,
  FormInputComponent,
  FormsModule,
  DeactivateDirective,
  AsyncPipe,
  LoaderDirective,
];
