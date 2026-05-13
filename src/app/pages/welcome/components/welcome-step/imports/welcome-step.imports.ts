import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { IconBtnComponent } from '@core/modules/components/components/icon-btn/icon-btn.component';
import { StatusCircleComponent } from '@core/modules/components/components/status-circle/status-circle.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';

export const WelcomeStepImports: Type<unknown>[] = [
  ButtonComponent,
  EqualPipe,
  ConditionPipe,
  NgTemplateOutlet,
  IconComponent,
  IconBtnComponent,
  StatusCircleComponent,
  EnumPipe,
];
