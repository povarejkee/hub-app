import { DatePipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormSliderComponent } from '@core/modules/form/components/form-slider/form-slider.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { MapPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiLink } from '@taiga-ui/core';
import { TuiSwitch } from '@taiga-ui/kit';
import { QRCodeModule } from 'angularx-qrcode';

export const ShortLinkDetailsImports: Type<unknown>[] = [
  QRCodeModule,
  ButtonComponent,
  ShadowComponent,
  IconComponent,
  DatePipe,
  BadgeComponent,
  MapPipe,
  FormSliderComponent,
  DisabledDirective,
  ReactiveFormsModule,
  LoaderDirective,
  MatButtonModule,
  TuiButton,
  TuiLink,
  AssetsControlComponent,
  TuiSwitch,
];
