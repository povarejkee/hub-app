import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { MaskitoDirective } from '@maskito/angular';
import { AssetsControlComponent, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { provideApiHub } from '@noda-lib/utils/http';
import { MapPipe } from '@noda-lib/utils/pipes';
import { MerchantsApiHub } from '@page/merchants/api';
import { TuiButton } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';
import {
  TuiInputModule,
  TuiSelectModule,
  TuiTextareaModule,
  TuiTextfieldControllerModule,
} from '@taiga-ui/legacy';

export const ShortLinkCreateImports: Type<unknown>[] = [
  ButtonComponent,
  LoaderDirective,
  FormTextareaComponent,
  AsyncPipe,
  FormInputNumberComponent,
  FormSelectComponent,
  FormInputComponent,
  ReactiveFormsModule,
  AssetsControlComponent,
  TuiInputModule,
  TuiSelectModule,
  MaskitoDirective,
  TuiTextfieldControllerModule,
  TuiButton,
  TuiTextareaModule,
  TuiButtonLoading,
  FormGroupErrorsStrategyPage,
  FormAutocompleteComponent,
  MapPipe,
];

export const ShortLinkCreateProviders = [
  provideApiHub(MerchantsApiHub),
  ...OverrideErrorStrategyProvider,
];
