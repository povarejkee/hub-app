import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormPhoneNumberComponent } from '@core/modules/form/components/form-phone-number/form-phone-number.component';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { MapPipe } from '@noda-lib/utils/pipes';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const OnboardingApplicationContactsImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormPhoneNumberComponent,
  IconComponent,
  MapPipe,
  ReactiveFormsModule,
  TuiInputModule,
  TuiTextfieldControllerModule,
];
