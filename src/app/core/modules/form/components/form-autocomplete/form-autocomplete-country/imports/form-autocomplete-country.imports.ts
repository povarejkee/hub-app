import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { FileNamePipe } from '@core/ui/file/pipes/filename.pipe';
import { DefaultValuePipe, EqualPipe, FilterPipe, NotDefinedPipe } from '@noda-lib/utils/pipes';
import { NgxMaskDirective } from 'ngx-mask';

export const FormAutocompleteCountryImports: Type<unknown>[] = [
  EqualPipe,
  FileNamePipe,
  AsyncPipe,
  MatFormFieldModule,
  FilterPipe,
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
];
