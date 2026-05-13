import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { FilterPipe } from '@noda-lib/utils/pipes';

import { EncryptPipe } from '../../../pipes/encrypt.pipe';

export const FormSearchImports: Type<unknown>[] = [
  AsyncPipe,
  FilterPipe,
  MatFormFieldModule,
  SpinnerComponent,
  EncryptPipe,
  CdkConnectedOverlay,
  BooleanPipe,
  FormsModule,
  NgTemplateOutlet,
  MatInputModule,
  CdkOverlayOrigin,
];
