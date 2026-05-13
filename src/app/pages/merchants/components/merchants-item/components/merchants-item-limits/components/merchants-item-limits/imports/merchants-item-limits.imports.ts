import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

export const MerchantsItemLimitsImports: Type<unknown>[] = [
  ButtonComponent,
  FormInputNumberComponent,
  EnumPipe,
  ReactiveFormsModule,
  DeactivateDirective,
  BooleanPipe,
  LoaderDirective,
];
