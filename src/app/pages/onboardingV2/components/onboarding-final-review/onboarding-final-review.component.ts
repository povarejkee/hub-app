import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Initialize } from '@noda-lib/utils/decorators';
import { provideApiHub } from '@noda-lib/utils/http';
import { TSignalState } from '@noda-lib/utils/managers';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import { TOnboardingV2Actions } from '@page/onboardingV2/types';
import { IOnboardingFinalReview } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { CacheHub } from 'src/app/api/cache.api.hub';

import { OnboardingControlImports } from './imports';

@Component({
  selector: 'ng-onboarding-final-review',
  templateUrl: './onboarding-final-review.component.html',
  styleUrls: ['./onboarding-final-review.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingControlImports,
  providers: [provideApiHub(CacheHub)],
})
export class OnboardingFinalReviewComponent implements OnInit, OnDestroy {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private dataService: OnBoardingV2DataService = inject(OnBoardingV2DataService);
  private cacheApiHub: CacheHub = inject(CacheHub);

  protected readonly dataFlags: TSignalState<OnboardingV2DataFlags> =
    this.dataService.getFullSignalState('flags');

  protected finalReviewData: WritableSignal<IOnboardingFinalReview> = signal(null);

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, payload }: TOnboardingV2Actions): void => {
        switch (type) {
          case 'get-final-review': {
            this.afterGetFinalReview(payload);
            break;
          }
        }
      });
  }

  ngOnInit(): void {
    this.cacheApiHub.countries$.cache();
    this.dataService.getFinalReview();
  }

  private afterGetFinalReview(data: IOnboardingFinalReview): void {
    this.finalReviewData.set(data);
  }

  ngOnDestroy(): void {
    this.dataService.unsubscribe();
  }
}
