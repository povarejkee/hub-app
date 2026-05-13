import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UrlPipe } from '@core/modules/pipes/url.pipe';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { AffixPipe, ConditionPipe, EqualPipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiLink, TuiNotification } from '@taiga-ui/core';
import { TuiButtonLoading, TuiCheckbox } from '@taiga-ui/kit';

import { FinalReviewDataTableComponent } from '../../final-review-data-table/final-review-data-table.component';

export const FinalReviewDetailsImports: Type<unknown>[] = [
  FinalReviewDataTableComponent,
  ReactiveFormsModule,
  AssetsControlComponent,
  TuiCheckbox,
  TuiLink,
  ConditionPipe,
  TuiButton,
  AffixPipe,
  EqualPipe,
  IconComponent,
  MapPipe,
  NgTemplateOutlet,
  TuiNotification,
  RouterLink,
  TuiButtonLoading,
  UrlPipe,
];
