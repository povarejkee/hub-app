import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BackComponent } from '@core/modules/components/components/back/back.component';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { EqualPipe, IncludesPipe } from '@noda-lib/utils/pipes';

import { C2BHeaderComponent } from '../../../shared/components/c2b-header/c2b-header.component';
import { AccountC2BChangeRequestComponent } from '../../account-c2b-change-request/account-c2b-change-request.component';
import { AccountC2BNotificationComponent } from '../../account-c2b-notification/account-c2b-notification.component';

export const AccountC2BSettlementImports: Type<unknown>[] = [
  AccountC2BChangeRequestComponent,
  ButtonComponent,
  EqualPipe,
  FormInputComponent,
  AsyncPipe,
  IncludesPipe,
  FormSelectComponent,
  FormDisabledDirective,
  ReactiveFormsModule,
  C2BHeaderComponent,
  BackComponent,
  AccountC2BNotificationComponent,
  DeactivateDirective,
  FormsModule,
];
