import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { ActionsBlockComponent } from '@core/ui/actions-block/actions-block.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { HideForRolesDirective } from '@core/ui/roles/directives/hide-for-roles.directive';
import { BadgeComponent } from '@noda-lib/assets/components';
import {
  AssetsControlComponent,
  AssetsFormModule,
  FormGroupErrorsStrategyPage,
} from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { ConditionPipe } from '@noda-lib/utils/pipes';
import { MerchantsItemDetailsAdminInfoComponent } from '@page/merchants/components/merchants-item/components/merchants-item-details-admin-info/merchants-item-details-admin-info.component';
import { MerchantsItemDetailsConditionComponent } from '@page/merchants/components/merchants-item/components/merchants-item-details-condition/merchants-item-details-condition.component';
import { TuiLink } from '@taiga-ui/core';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const MerchantsItemDetailsImports: Type<unknown>[] = [
  ActionsBlockComponent,
  AssetsControlComponent,
  AsyncPipe,
  AssetsFormModule,
  BadgeComponent,
  ConditionPipe,
  DeactivateDirective,
  EnumPipe,
  FormAutocompleteComponent,
  FormAutocompleteCountryComponent,
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  HideForRolesDirective,
  LoaderDirective,
  MerchantsItemDetailsConditionComponent,
  MerchantsItemDetailsAdminInfoComponent,
  ReactiveFormsModule,
  SpinnerComponent,
  TuiInputDateModule,
  TuiInputModule,
  TuiLink,
  TuiTextfieldControllerModule,
];
