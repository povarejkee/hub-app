import { NgClass } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { DefaultValuePipe, EqualPipe } from '@noda-lib/utils/pipes';

import { IconComponent } from '../../icon/icon.component';
import { SpinnerComponent } from '../../spinner/spinner.component';

export const ButtonImports: Type<unknown>[] = [
  EqualPipe,
  SpinnerComponent,
  IconComponent,
  NgClass,
  DefaultValuePipe,
  MatButtonModule,
];
