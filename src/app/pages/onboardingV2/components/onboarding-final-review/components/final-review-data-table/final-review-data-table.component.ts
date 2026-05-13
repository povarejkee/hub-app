import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import type { MaskitoOptions } from '@maskito/core';
import { maskitoNumberOptionsGenerator } from '@maskito/kit';
import { maskitoPhoneOptionsGenerator } from '@maskito/phone';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { CacheRequest, provideApiHub } from '@noda-lib/utils/http';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { TControlType } from '@store/modules/onboardingV2/types';
import metadata from 'libphonenumber-js/min/metadata';
import { CacheHub } from 'src/app/api/cache.api.hub';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { FinalReviewDB } from '../../db';
import {
  TableRow,
  TFlattenedOnboardingFinalReview,
  TFlattenedOnboardingFinalReviewTransformed,
} from '../../types';
import { FinalReviewDataTableImports } from './imports';

@Component({
  selector: 'ng-final-review-data-table',
  templateUrl: './final-review-data-table.component.html',
  styleUrls: ['./final-review-data-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: FinalReviewDataTableImports,
  providers: [provideApiHub(CacheHub)],
})
export class FinalReviewDataTableComponent {
  protected countries$: CacheRequest<ICountryV2[]> = inject(CacheHub).countries$.cache();

  private readonly industryTypes: SelectOption[] = getDataFromDB(SharedDB, [
    'industryTypes',
  ]);
  private readonly businessTypes: SelectOption[] = getDataFromDB(SharedDB, [
    'businessTypes',
  ]);
  public uboName: Record<TControlType, string> = getDataFromDB(OnboardingV2DB, [
    'control',
    'uboName',
  ]);
  private readonly optionalFields: Array<keyof TFlattenedOnboardingFinalReviewTransformed> =
    getDataFromDB(FinalReviewDB, [
      'optionalFields',
    ]);

  protected data: InputSignal<Partial<TFlattenedOnboardingFinalReviewTransformed>> = input.required(
    {
      transform: (value: Partial<TFlattenedOnboardingFinalReview>) => {
        if (value.type) {
          return {
            ...value,
            ...value.details,
            ...value.roles,
          };
        }

        return value;
      },
    },
  );
  protected rows: InputSignal<TableRow[]> = input.required();

  protected readonly options: Required<MaskitoOptions> = maskitoNumberOptionsGenerator({
    thousandSeparator: ' ',
    maximumFractionDigits: 2,
  });

  protected readonly phoneOptions: Required<MaskitoOptions> = maskitoPhoneOptionsGenerator({
    metadata,
  });

  protected stringifyCountries: Signal<(value: string) => string> = computed(() => {
    return (value: string): string =>
      this.findOptionByField(this.countries$.value(), 'countryCode', value)?.name || '';
  });

  protected stringifyIndustryType: Signal<string> = computed(
    () =>
      this.findOptionByField(this.industryTypes, 'value', this.data().industryType)?.title || '',
  );

  protected stringifyTypeOfBusiness: Signal<string> = computed(
    () =>
      this.findOptionByField(this.businessTypes, 'value', this.data().typeOfBusiness)?.title || '',
  );

  protected stringifyRole: Signal<string> = computed((): string => {
    const uboName: string = this.uboName[this.data().type];

    switch (true) {
      case this.data().isShareholderRole:
        return this.data().ownershipPercentage
          ? `${uboName}, ${this.data().ownershipPercentage}%`
          : uboName;
      case this.data().isUboRole:
        return this.data().ownershipPercentage
          ? `${uboName}, ${this.data().ownershipPercentage}%`
          : uboName;
      case this.data().isDirectorRole:
        return 'Director';
      case this.data().isAuthorizedSignatoryRole:
        return 'Authorised signatory';
      default:
        return '';
    }
  });

  @Bind()
  protected isShowRow(row: TableRow): boolean {
    if (this.optionalFields.includes(row.rowId)) {
      return Boolean(this.data()[row.rowId]);
    }

    return true;
  }

  private findOptionByField<T, K extends keyof T>(options: T[], value: K, targetValue: T[K]): T {
    return options?.find(opt => opt[value] === targetValue);
  }
}
