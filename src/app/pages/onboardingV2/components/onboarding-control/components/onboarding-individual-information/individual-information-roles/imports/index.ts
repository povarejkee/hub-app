import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormCheckboxGroupComponent } from '@core/modules/form/components/form-checkbox-group/form-checkbox-group.component';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiSwitch } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const IndividualInformationRolesImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormCheckboxGroupComponent,
  ReactiveFormsModule,
  TuiTextfieldControllerModule,
  TuiSwitch,
  TuiInputModule,
  IconComponent,
  MaskitoDirective,
];
