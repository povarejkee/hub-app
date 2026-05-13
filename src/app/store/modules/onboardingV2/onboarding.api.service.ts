import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IResponse } from '@core/interfaces/IResponse';
import { IWebsite } from '@core/interfaces/IWebsite';
import { getFieldValue } from '@core/modules/form/handlers/form.handlers';
import { TWebsitesQuery } from '@core/types/websites.types';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import {
  IOnboardingApplication,
  IOnboardingComplete,
  IOnboardingControlList,
  IOnboardingFinalReview,
  IOnboardingSignResponse,
  IOnboardingWebsite,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { TControlType, TOnboardingControl } from '@store/modules/onboardingV2/types';
import { Observable } from 'rxjs';

@Injectable()
export class OnboardingV2ApiService {
  private http: HttpClient = inject(HttpClient);

  public getApplication(): Observable<IOnboardingApplication> {
    return this.http.get<IOnboardingApplication>('@/v2/onboarding/application');
  }

  public updateApplication(
    application: IOnboardingApplication,
  ): Observable<IOnboardingApplication> {
    return this.http.put<IOnboardingApplication>('@/v2/onboarding/application', application);
  }

  public getFinalReview(): Observable<IOnboardingFinalReview> {
    return this.http.get<IOnboardingFinalReview>('@/v2/onboarding/finalreview');
  }

  public getWebsites(query: TWebsitesQuery): Observable<IResponse<IWebsite>> {
    const params: HttpParams = new HttpParams({ fromObject: query as any });

    return this.http.get<IResponse<IWebsite>>('@/v2/onboarding/websites', { params });
  }

  public saveWebsite(website: IWebsite): Observable<IOnboardingWebsite> {
    return this.http.post<IOnboardingWebsite>('@/v2/onboarding/websites', website);
  }

  public deleteWebsite(id: string): Observable<IOnboardingComplete> {
    return this.http.delete<IOnboardingComplete>(`@/v2/onboarding/websites/${id}`);
  }

  public completeWebsiteStep(): Observable<IOnboardingComplete> {
    return this.http.post<IOnboardingComplete>('@/v2/Onboarding/Websites/CompleteStep', null);
  }

  public getControlData(): Observable<IOnboardingControlList> {
    return this.http.get<IOnboardingControlList>('@/v2/onboarding/control');
  }

  public deleteControlEntity(id: string, type: TControlType): Observable<IOnboardingControlList> {
    return this.http.delete<IOnboardingControlList>(
      `@/v2/onboarding/control/directorsAndBusinessOwners/${type}/${id}`,
    );
  }

  public createControlEntity(
    controlEntity: FormData | TOnboardingControl,
  ): Observable<IOnboardingControlList> {
    const entityType: TControlType = getFieldValue<TOnboardingControl>(
      controlEntity as TOnboardingControl,
      'type',
    ) as TControlType;

    return this.http.post<IOnboardingControlList>(
      `@/v2/onboarding/control/directorsAndBusinessOwners/${entityType}`,
      controlEntity,
    );
  }

  public updateControlEntity(
    controlEntity: FormData | TOnboardingControl,
  ): Observable<IOnboardingControlList> {
    const entityType: TControlType = getFieldValue<TOnboardingControl>(
      controlEntity as TOnboardingControl,
      'type',
    ) as TControlType;
    const entityId: string = getFieldValue<TOnboardingControl>(
      controlEntity as TOnboardingControl,
      'id',
    ) as string;

    return this.http.put<IOnboardingControlList>(
      `@/v2/onboarding/control/directorsAndBusinessOwners/${entityType}/${entityId}`,
      controlEntity,
    );
  }

  // HS-4174: будет раскоменчено
  // public getControlEntityRequiredDocuments(
  //   roles: TControlRoles,
  // ): Observable<TRequestedDocumentsList> {
  //   const params: HttpParams = new HttpParams({ fromObject: roles });

  //   return this.http.get<TRequestedDocumentsList>(
  //     '@/v2/onboarding/control/directorsAndBusinessOwners/person/requiredDocuments',
  //     { params },
  //   );
  // }

  public signApplication(): Observable<IOnboardingSignResponse> {
    return this.http.post<IOnboardingSignResponse>(`@/v2/onboarding/FinalReview/Sign`, {});
  }

  public getApplicationIncorporationCountries(): Observable<ICountryV2[]> {
    return this.http.get<ICountryV2[]>(
      '@/v2/Onboarding/Application/CompanyDetails/IncorporationCountries',
    );
  }

  public getLicensingCountries(): Observable<ICountryV2[]> {
    return this.http.get<ICountryV2[]>(
      '@/v2/Onboarding/Application/BusinessActivities/LicensingCountries',
    );
  }

  public getControlIncorporationCountries(): Observable<ICountryV2[]> {
    return this.http.get<ICountryV2[]>(
      '@/v2/Onboarding/Control/DirectorsAndBusinessOwners/Company/Details/CountriesOfIncorporation',
    );
  }

  public getCitizenshipCountries(): Observable<ICountryV2[]> {
    return this.http.get<ICountryV2[]>(
      '@/v2/Onboarding/Control/DirectorsAndBusinessOwners/Person/Details/CitizenshipCountries',
    );
  }
}
