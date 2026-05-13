import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormSliderComponent } from '@core/modules/form/components/form-slider/form-slider.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';

export const AccountSettingsImports: Type<unknown>[] = [
  FormSliderComponent,
  DisabledDirective,
  ReactiveFormsModule,
  LoaderDirective,
  AsyncPipe,
];
