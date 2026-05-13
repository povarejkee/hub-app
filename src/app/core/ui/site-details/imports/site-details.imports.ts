import { DatePipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CopyButtonComponent } from '@core/modules/components/components/copy-button/copy-button.component';
import { AutoHintDirective } from '@core/modules/directives/auto-hint.directive';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { FormatValuePipe } from '@core/modules/pipes/format-value.pipe';
import { BadgeComponent, ChipComponent, IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { EqualPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiHintDirective, TuiLink } from '@taiga-ui/core';
import { TuiButtonLoading, TuiChip } from '@taiga-ui/kit';
import { TuiTextareaModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const SiteDetailsImports: Type<unknown>[] = [
  AssetsControlComponent,
  AutoHintDirective,
  BadgeComponent,
  ChipComponent,
  CopyButtonComponent,
  DatePipe,
  EnumPipe,
  EqualPipe,
  FormatValuePipe,
  FormDisabledDirective,
  IconComponent,
  ReactiveFormsModule,
  TuiButton,
  TuiButtonLoading,
  TuiChip,
  TuiHintDirective,
  TuiLink,
  TuiTextareaModule,
  TuiTextfieldControllerModule,
];
