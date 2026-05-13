import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, OnDestroy } from '@angular/core';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TWebsitesQuery } from '@core/types/websites.types';
import { TableRowsRequestV2$ } from '@core/ui/table-v2/types/table-v2.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  SignalState,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import { OnboardingV2DataState } from '@page/onboardingV2/states/onboarding.data.state';
import { TOnboardingV2Actions } from '@page/onboardingV2/types';
import {
  IOnboardingApplication,
  IOnboardingComplete,
  IOnboardingControlList,
  IOnboardingFinalReview,
  IOnboardingSignResponse,
  IOnboardingWebsite,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { OnboardingV2ApiService } from '@store/modules/onboardingV2/onboarding.api.service';
import { TControlType, TOnboardingControl } from '@store/modules/onboardingV2/types';
import { map } from 'rxjs';

@Injectable()
export class OnBoardingV2DataService
  extends ExtendsFactory(
    SignalState({ flags: OnboardingV2DataFlags, state: OnboardingV2DataState }),
    ServiceManager<TFullManagers, TOnboardingV2Actions, OnBoardingV2DataService>(),
  )
  implements OnDestroy {
  private onboardingApiService: OnboardingV2ApiService = inject(OnboardingV2ApiService);

  public getApplication(): void {
    this.setSignalState('flags', 'isLoadingApplication', true);

    const next = (application: IOnboardingApplication): void => {
      this.setSignalState('flags', 'isLoadingApplication', false);
      this.action(new ServiceAction('get-application', application));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isLoadingApplication', false);
      this.onError('error-get-application')(e);
    };

    this.onboardingApiService
      .getApplication()
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public updateApplication(application: IOnboardingApplication): void {
    this.setSignalState('flags', 'isSendingApplication', true);

    const next = (updatedApplication: IOnboardingApplication): void => {
      this.setSignalState('flags', 'isSendingApplication', false);
      this.action(new ServiceAction('update-application', updatedApplication));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isSendingApplication', false);
      this.onError('error-update-application')(e);
    };

    this.onboardingApiService
      .updateApplication(application)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public getWebsites(): TableRowsRequestV2$<IWebsite> {
    return (query: TWebsitesQuery) => {
      return this.onboardingApiService.getWebsites(query).pipe(
        map(({ items }) => items),
        this.untilDestroyed(),
      );
    };
  }

  public addWebsite(candidate: IWebsite): void {
    this.setSignalState('flags', 'isLoadingWebsite', true);

    const next = (onboardingWebsite: IOnboardingWebsite): void => {
      this.setSignalState('flags', 'isLoadingWebsite', false);
      this.action(new ServiceAction('add-website', onboardingWebsite));
    };

    this.onboardingApiService
      .saveWebsite(candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-add-website') });
  }

  public completeWebsiteStep(): void {
    this.setSignalState('flags', 'isCompletingWebsiteStep', true);

    const next = ({ onboardingInfo }: IOnboardingComplete): void => {
      this.setSignalState('flags', 'isCompletingWebsiteStep', false);
      this.action(new ServiceAction('complete-website-step', onboardingInfo));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isCompletingWebsiteStep', false);
      this.onError('error-add-website')(e);
    };

    this.onboardingApiService
      .completeWebsiteStep()
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public deleteWebsite(website: IWebsite): void {
    const next = ({ onboardingInfo }: IOnboardingComplete): void => {
      this.action(new ServiceAction('delete-website', { ...website, onboardingInfo }));
    };

    this.onboardingApiService
      .deleteWebsite(website.id)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-delete-website') });
  }

  public getControlData(): void {
    this.setSignalState('flags', 'isLoadingControlData', true);

    const next = (controlData: TOnboardingControl[]): void => {
      this.setSignalState('flags', 'isLoadingControlData', false);
      this.action(new ServiceAction('get-control-list', controlData));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isLoadingControlData', false);
      this.onError('error-get-control-list')(e);
    };

    this.onboardingApiService
      .getControlData()
      .pipe(
        map(({ directorsAndBusinessOwners }: IOnboardingControlList) => directorsAndBusinessOwners),
        this.untilDestroyed(),
      )
      .subscribe({ next, error });
  }

  public deleteControlEntity(id: string, type: TControlType): void {
    this.setSignalState('flags', 'isDeletingControlData', true);
    this.setSignalState('state', 'deletedId', id);

    const next = (newControlData: IOnboardingControlList): void => {
      this.setSignalState('flags', 'isDeletingControlData', false);
      this.setSignalState('state', 'deletedId', null);
      this.action(new ServiceAction('delete-control', newControlData));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isDeletingControlData', false);
      this.setSignalState('state', 'deletedId', null);
      this.onError('error-delete-control')(e);
    };

    this.onboardingApiService
      .deleteControlEntity(id, type)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public createControlEntity(controlEntity: FormData | TOnboardingControl): void {
    this.setSignalState('flags', 'isSendingControlEntity', true);

    const next = (newControlData: IOnboardingControlList): void => {
      this.setSignalState('flags', 'isSendingControlEntity', false);
      this.action(new ServiceAction('create-control', newControlData));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isSendingControlEntity', false);
      this.onError('error-create-control')(e);
    };

    this.onboardingApiService
      .createControlEntity(controlEntity)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public updateControlEntity(controlEntity: FormData | TOnboardingControl): void {
    this.setSignalState('flags', 'isSendingControlEntity', true);

    const next = (newControlData: IOnboardingControlList): void => {
      this.setSignalState('flags', 'isSendingControlEntity', false);
      this.action(new ServiceAction('update-control', newControlData));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isSendingControlEntity', false);
      this.onError('error-update-control')(e);
    };

    this.onboardingApiService
      .updateControlEntity(controlEntity)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  // HS-4174: будет раскоменчено
  // public getControlEntityRequiredDocuments(
  //   roles: TControlRoles,
  // ): Observable<TRequestedDocumentsList> {
  //   this.setSignalState('flags', 'isLoadingRequestedDocumentsList', true);

  //   return this.onboardingApiService.getControlEntityRequiredDocuments(roles).pipe(
  //     tap(() => this.setSignalState('flags', 'isLoadingRequestedDocumentsList', false)),
  //     this.untilDestroyed(),
  //   );
  // }

  public getFinalReview(): void {
    this.setSignalState('flags', 'isLoadingFinalReview', true);

    const next = (data: IOnboardingFinalReview): void => {
      this.setSignalState('flags', 'isLoadingFinalReview', false);
      this.action(new ServiceAction('get-final-review', data));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isLoadingFinalReview', false);
      this.onError('error-get-final-review')(e);
    };

    this.onboardingApiService
      .getFinalReview()
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public signApplication(): void {
    this.setSignalState('flags', 'isSigningApplication', true);

    const next = (data: IOnboardingSignResponse): void => {
      this.setSignalState('flags', 'isSigningApplication', false);
      this.action(new ServiceAction('sign-application', data));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isSigningApplication', false);
      this.onError('error-sign-application')(e);
    };

    this.onboardingApiService
      .signApplication()
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  ngOnDestroy(): void {
    this.unsubscribe();
  }
}
