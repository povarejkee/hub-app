import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { LoaderV2Directive } from '@core/modules/directives/loader-v2.directive';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiActiveZone } from '@taiga-ui/cdk';
import { TuiButton, TuiDataList, TuiDropdown, TuiNotification } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';

import { OnboardingControlCompanyComponent } from '../components/onboarding-control-company/onboarding-control-company.component';
import { OnboardingControlListItemComponent } from '../components/onboarding-control-list-item/onboarding-control-list-item.component';
import { OnboardingIndividualInformationComponent } from '../components/onboarding-individual-information/onboarding-individual-information.component';

export const OnboardingControlImports: Type<unknown>[] = [
  IconComponent,
  LoaderV2Directive,
  ModalV2Component,
  OnboardingControlCompanyComponent,
  OnboardingControlListItemComponent,
  OnboardingIndividualInformationComponent,
  TuiButton,
  ...TuiDataList,
  ...TuiDropdown,
  RouterLink,
  TuiButtonLoading,
  TuiActiveZone,
  AssetsControlComponent,
  TuiNotification,
  ReactiveFormsModule,
];
