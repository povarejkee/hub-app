import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { UrlPipe } from '@core/modules/pipes/url.pipe';
import { SanitizerPipe } from '@noda-lib/utils/pipes';

export const PayoutsPaymentInstructionImports: Type<unknown>[] = [
  SanitizerPipe,
  UrlPipe,
  ModalComponent,
  MatButtonModule,
];
