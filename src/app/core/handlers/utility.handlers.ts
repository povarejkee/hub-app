import { HttpErrorResponse } from '@angular/common/http';
import { IResponseError } from '@core/api/interfaces/IResponseError';
import { TimeValue, TRange } from '@core/modules/form/types/form.types';
import { isEqual, isValidDate } from '@noda-lib/utils/handlers';
import { Store } from '@noda-lib/utils/store';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { ICallingCode } from '@store/modules/users/interfaces/ICallingCode';
import { UsersController } from '@store/modules/users/users.controller';
import { RootStore } from '@store/store/classes/Store.model';
import moment, { Moment } from 'moment';
import { filter, firstValueFrom } from 'rxjs';

function findCountryByCode(callingCodes: ICallingCode[], countryCode: string): string {
  const name: string = callingCodes.find(
    callingCode => callingCode.countryCode === countryCode,
  )?.name;

  return name || 'Unknown country';
}

export function getAlertTextByServerError(error: HttpErrorResponse): string {
  const isInternalServerError: boolean = !Array.isArray(error.error);

  let alertText: string;

  if (isInternalServerError) {
    alertText = error.error;
  } else {
    const { errorMessage }: IResponseError = error.error[0];

    alertText = errorMessage;
  }

  return alertText;
}

export function checkDateRange(date: Date | string, minDate: Date, maxDate: Date): Date {
  const isDate: boolean = isValidDate(date);
  if (!date || !isDate) return null;

  const momentDate: Moment = moment(new Date(date));
  const isLess: boolean = momentDate.isBefore(minDate);
  const isMore: boolean = momentDate.isAfter(maxDate);

  return isLess ? minDate : isMore ? maxDate : new Date(date);
}

export function skipDateChanges(date: Date, minDate: Date, maxDate: Date) {
  if (!date) return null;

  const momentDate: Moment = moment(date);
  const isLess: boolean = momentDate.isBefore(minDate);
  const isMore: boolean = momentDate.isAfter(maxDate);

  return isLess || isMore;
}

export function preventDisabledSetDate(
  date: Date,
  rangeDate: Date,
  time: TimeValue,
  rangeType: TRange,
  offset: number = 1,
): boolean {
  if (!date || !rangeDate) return false;

  const offsetValue: number = isEqual(rangeType, 'min') ? -offset : offset;

  const momentDate: Moment = moment(date).add(offsetValue, time);
  const compareMethod = isEqual(rangeType, 'min') ? 'isBefore' : 'isAfter';

  return momentDate[compareMethod](rangeDate);
}

export async function getCountryNameByCountryCode(
  countryCode: string,
  usersController: UsersController,
  rootStore: Store<RootStore>,
): Promise<string> {
  const storedCallingCodes: ICallingCode[] = rootStore.store.get('callingCodes');

  if (storedCallingCodes) {
    return findCountryByCode(storedCallingCodes, countryCode);
  }

  const countries: ICountry[] = rootStore.store.get('countries');

  if (countries) {
    const name: string = countries.find(({ code }) => code === countryCode)?.name;

    return name;
  }

  const callingCodes: ICallingCode[] = await firstValueFrom(
    usersController.getCallingCodes('@/reference/callingCodes').pipe(filter(Boolean)),
  );

  return findCountryByCode(callingCodes, countryCode);
}

export function scrollToElement(selector: string): void {
  const element: HTMLElement = document.querySelector(selector);

  element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
