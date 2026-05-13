import { KeyValuePipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';

export const MerchantsItemTransactionDetailsImports: Type<unknown>[] = [
  FormInputComponent,
  FormsModule,
  KeyValuePipe,
  IconComponent,
  MatTooltipModule,
  LoaderDirective,
];
