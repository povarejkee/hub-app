import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormPhoneNumberComponent } from '@core/modules/form/components/form-phone-number/form-phone-number.component';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { ActionsBlockComponent } from '@core/ui/actions-block/actions-block.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import {
  AssetsControlComponent,
  AssetsFormModule,
  FormGroupErrorsStrategyPage,
} from '@noda-lib/assets/form';
import { EqualPipe, NotEqualPipe } from '@noda-lib/utils/pipes';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const MerchantsItemContactsImports: Type<unknown>[] = [
  LoaderDirective,
  AsyncPipe,
  DeactivateDirective,
  ReactiveFormsModule,
  FormDisabledDirective,
  AssetsControlComponent,
  NotEqualPipe,
  EqualPipe,
  IconComponent,
  TuiInputModule,
  MaskitoDirective,
  AssetsFormModule,
  FormsModule,
  TuiTextfieldControllerModule,
  FormPhoneNumberComponent,
  ActionsBlockComponent,
  FormGroupErrorsStrategyPage,
];
