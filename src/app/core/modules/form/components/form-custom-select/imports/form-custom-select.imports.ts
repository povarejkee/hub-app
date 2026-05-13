import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { NotDefinedPipe, SymbolLimit } from '@noda-lib/utils/pipes';

export const FormCustomSelectImports: Type<unknown>[] = [
  SpinnerComponent,
  SymbolLimit,
  NotDefinedPipe,
  CdkOverlayOrigin,
  CdkConnectedOverlay,
  NgTemplateOutlet,
];
