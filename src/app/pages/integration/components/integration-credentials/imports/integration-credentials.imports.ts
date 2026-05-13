import { Type } from '@angular/core';
import { CopyButtonComponent } from '@core/modules/components/components/copy-button/copy-button.component';
import { EncryptPipe } from '@core/modules/form/pipes/encrypt.pipe';
import { EqualPipe, StringLimitPipe } from '@noda-lib/utils/pipes';

export const IntegrationCredentialsImports: Type<unknown>[] = [
  CopyButtonComponent,
  EncryptPipe,
  EqualPipe,
  StringLimitPipe,
];
