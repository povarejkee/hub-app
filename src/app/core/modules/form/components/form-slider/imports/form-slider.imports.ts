import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacySlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { DefaultValuePipe, EqualPipe } from '@noda-lib/utils/pipes';

export const FormSliderImports: Type<unknown>[] = [
  MatLegacySlideToggleModule,
  EqualPipe,
  DefaultValuePipe,
  NgTemplateOutlet,
];
