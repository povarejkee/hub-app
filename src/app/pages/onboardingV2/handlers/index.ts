import { convertDateToTuiFormat } from '@core/modules/form/handlers/form.handlers';
import { getDataFromDB } from '@noda-lib/utils/db';
import { deepCopy, isNullish, isObject } from '@noda-lib/utils/handlers';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import {
  TControlFormRawRoles,
  TControlFormRawValue,
  TControlFormValue,
  TControlListItem,
} from '@page/onboardingV2/types';
import { IOnboardingApplication } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import {
  TControlCompanyDetails,
  TControlPersonDetails,
  TControlRoles,
  TControlType,
  TOnboardingControl,
} from '@store/modules/onboardingV2/types';

function replaceNulls<T>(obj: T, defaults: Record<string, string>): T {
  for (const key in obj) {
    if (obj[key] === null && key in defaults) {
      obj[key] = defaults[key] as T[typeof key];
    } else if (isObject(obj[key]) && obj[key] !== null) {
      obj[key] = replaceNulls(obj[key] as T, defaults) as T[typeof key];
    }
  }

  return obj;
}

export function handlerApplicationData(
  applicationData: IOnboardingApplication,
): IOnboardingApplication {
  const defaults: Record<string, string> = getDataFromDB(OnboardingV2DB, [
    'application',
    'defaultCountry',
  ]);

  const applicationDataCopy: IOnboardingApplication = deepCopy(applicationData);

  applicationDataCopy.companyDetails.incorporationDate = convertDateToTuiFormat(
    applicationData.companyDetails.incorporationDate as string,
  );

  return replaceNulls(applicationDataCopy, defaults);
}

export function convertControlToListItemData(controlEntity: TOnboardingControl): TControlListItem {
  const listIcons: Record<TControlType, string> = getDataFromDB(OnboardingV2DB, [
    'control',
    'listIcons',
  ]);

  const { id, isCompletionRequired, type, roles }: TOnboardingControl = controlEntity;
  let name;

  switch (type) {
    case 'Company':
      name = (controlEntity.details as TControlCompanyDetails).legalName;
      break;
    case 'Person':
      name = (controlEntity.details as TControlPersonDetails).fullName;
      break;
  }

  return {
    name,
    id,
    isCompletionRequired,
    roles,
    icon: listIcons[type],
  };
}

export function handlerControlData(controlData: TOnboardingControl): TOnboardingControl {
  if (isNullish(controlData)) {
    return null;
  }

  return {
    ...controlData,
    details: {
      ...controlData.details,
      dateOfIncorporation: convertDateToTuiFormat(
        (controlData.details as TControlCompanyDetails).dateOfIncorporation as string,
      ),
    },
  };
}

export function prepareFormControlValue(formValue: TControlFormRawValue): TControlFormValue {
  const { roleCheckboxes, ownershipPercentage }: TControlFormRawRoles = formValue.roles;

  const preparedValue: TControlFormValue = {
    ...formValue,
    roles: {
      ownershipPercentage,
      ...roleCheckboxes,
    },
  };

  return preparedValue;
}

export function getFormRoles(roles: TControlRoles): TControlFormRawRoles {
  const { ownershipPercentage, ...restRoles }: TControlRoles = roles;

  const preparedFormRoles: TControlFormRawRoles = {
    ownershipPercentage,
    roleCheckboxes: restRoles,
  };

  return preparedFormRoles;
}
