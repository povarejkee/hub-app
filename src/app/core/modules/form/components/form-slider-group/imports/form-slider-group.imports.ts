import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacySlideToggleModule as MatSlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { DefaultValuePipe, EqualPipe } from '@noda-lib/utils/pipes';

export const FormSliderGroupImports: Type<unknown>[] = [
  EqualPipe,
  NgTemplateOutlet,
  DefaultValuePipe,
  MatSlideToggleModule,
];
