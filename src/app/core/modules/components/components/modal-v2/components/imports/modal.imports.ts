import { PortalModule } from '@angular/cdk/portal';
import { NgClass } from '@angular/common';
import { Type } from '@angular/core';
import { AutoHintDirective } from '@core/modules/directives/auto-hint.directive';
import { IconComponent } from '@noda-lib/assets/components';
import { TuiHintDirective } from '@taiga-ui/core';

export const ModalV2Imports: Type<unknown>[] = [
  AutoHintDirective,
  NgClass,
  IconComponent,
  PortalModule,
  TuiHintDirective,
];
