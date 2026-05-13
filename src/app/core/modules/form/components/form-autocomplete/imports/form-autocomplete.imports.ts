import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { DefaultValuePipe, EqualPipe, FilterPipe, NotDefinedPipe } from '@noda-lib/utils/pipes';
import { NgxMaskDirective } from 'ngx-mask';

export const FormAutocompleteImports: Type<unknown>[] = [
  EqualPipe,
  AsyncPipe,
  FilterPipe,
  MatFormFieldModule,
  IconComponent,
  NotDefinedPipe,
  SpinnerComponent,
  DefaultValuePipe,
  FormsModule,
  BooleanPipe,
  CdkOverlayOrigin,
  MatInputModule,
  NgxMaskDirective,
  CdkConnectedOverlay,
  NgTemplateOutlet,
  MatButtonModule,
  MatTooltipModule,
];
