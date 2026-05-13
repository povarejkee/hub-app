import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NoLeadingSpaceDirective } from '@core/modules/directives/no-leading-space.directive';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiButton } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const AddWebsiteFormComponentImports: Type<unknown>[] = [
  ReactiveFormsModule,
  IconComponent,
  TuiButton,
  TuiButtonLoading,
  FormDisabledDirective,
  AssetsControlComponent,
  TuiInputModule,
  TuiTextfieldControllerModule,
  NoLeadingSpaceDirective,
];
