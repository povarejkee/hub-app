import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { ConditionPipe } from '@noda-lib/utils/pipes';

export const MerchantsItemContractThresholdImports: Type<unknown>[] = [
  FormInputComponent,
  FormInputNumberComponent,
  IconComponent,
  ReactiveFormsModule,
  ConditionPipe,
  NgTemplateOutlet,
];
