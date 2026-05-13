import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NoLeadingSpaceDirective } from '@core/modules/directives/no-leading-space.directive';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { LoaderComponent } from '@noda-lib/assets/components';
import { FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { TuiButton } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';

import { IndividualInformationDetailsComponent } from '../individual-information-details/individual-information-details.component';
import { IndividualInformationFilesComponent } from '../individual-information-files/individual-information-files.component';
import { IndividualInformationRolesComponent } from '../individual-information-roles/individual-information-roles.component';

export const IndividualInformationImports: Type<unknown>[] = [
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  IndividualInformationDetailsComponent,
  IndividualInformationRolesComponent,
  IndividualInformationFilesComponent,
  LoaderComponent,
  NoLeadingSpaceDirective,
  ReactiveFormsModule,
  TuiButton,
  TuiButtonLoading,
];
