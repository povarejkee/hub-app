import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OnboardingLoadingImports } from '@page/onboardingV2/components/onboarding-loading/imports';

@Component({
  selector: 'ng-onboarding-loading',
  templateUrl: './onboarding-loading.component.html',
  styleUrls: ['./onboarding-loading.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingLoadingImports,
})
export class OnboardingLoadingComponent {}
