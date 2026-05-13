import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';

import { ButtonComponent } from '../../button/button.component';
import { IconComponent } from '../../icon/icon.component';

export const ModalImports: Type<unknown>[] = [
  ButtonComponent,
  NgClass,
  IconComponent,
  MatButtonModule,
  NgTemplateOutlet,
];
