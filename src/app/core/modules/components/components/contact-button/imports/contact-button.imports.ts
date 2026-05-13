import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { SanitizerPipe } from '@noda-lib/utils/pipes';

import { PictureComponent } from '../../picture/picture.component';

export const ContactButtonImports: Type<unknown>[] = [
  PictureComponent,
  SanitizerPipe,
  MatButtonModule,
];
