import { SYMBOL_INFINITY } from '@core/constants';
import { getDataFromDB } from '@noda-lib/utils/db';
import { deepReplaceValue, isNullish } from '@noda-lib/utils/handlers';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { EnThresholdErrors } from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/card-payins-contract.enums';
import {
  TCardTypes,
  Threshold,
  ThresholdErrorType,
  ThresholdMap,
  ThresholdRange,
  TScheme,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

function formatError(
  errorType: ThresholdErrorType,
  cardType: TCardTypes,
  aThreshold: ThresholdRange,
  bThreshold: ThresholdRange,
): string {
  const errorFunc = getDataFromDB(MerchantsItemContractDb, [
    'payinsContract',
    'thresholdValidationErrors',
    'comparingError',
  ]);

  const formattedAThreshold: ThresholdRange = deepReplaceValue(
    aThreshold,
    Infinity,
    SYMBOL_INFINITY,
  );
  const formattedBThreshold: ThresholdRange = deepReplaceValue(
    bThreshold,
    Infinity,
    SYMBOL_INFINITY,
  );

  return errorFunc(errorType, cardType, formattedAThreshold, formattedBThreshold);
}

function groupThresholdsByCardType(thresholds: Threshold[]): ThresholdMap {
  const map: ThresholdMap = {};

  thresholds.forEach(({ lowerThreshold, upperThreshold, schemes }: Threshold): void => {
    schemes.forEach((scheme: TScheme): void => {
      scheme.cardTypes.forEach((cardType: TCardTypes): void => {
        if (!map[cardType]) {
          map[cardType] = [];
        }

        map[cardType].push({
          lowerThreshold: Number(lowerThreshold),
          upperThreshold:
            isNullish(upperThreshold) || upperThreshold === '' ? Infinity : Number(upperThreshold),
        });
      });
    });
  });

  return map;
}

function sortRangesByLower(ranges: ThresholdRange[]): ThresholdRange[] {
  return ranges
    .slice()
    .sort((a: ThresholdRange, b: ThresholdRange): number => +a.lowerThreshold - +b.lowerThreshold);
}

function checkForCollisionsAndGaps(cardType: TCardTypes, ranges: ThresholdRange[]): string[] {
  const errors: string[] = [];

  for (let i = 0; i < ranges.length - 1; i++) {
    const curr: ThresholdRange = ranges[i];
    const next: ThresholdRange = ranges[i + 1];

    if (curr.upperThreshold > next.lowerThreshold) {
      errors.push(formatError(EnThresholdErrors.collision, cardType, curr, next));
    } else if (curr.upperThreshold < next.lowerThreshold) {
      errors.push(formatError(EnThresholdErrors.gap, cardType, curr, next));
    }
  }

  return errors;
}

function validateCurrentThreshold(threshold: Threshold): string {
  const allCardTypes: TCardTypes[] = threshold.schemes.flatMap(
    (s: TScheme): TCardTypes[] => s.cardTypes,
  );
  const duplicates: TCardTypes[] = allCardTypes.filter(
    (ct: TCardTypes, i: number, arr: TCardTypes[]): boolean => arr.indexOf(ct) !== i,
  );
  const uniqueDuplicates: TCardTypes[] = [...new Set(duplicates)];

  if (uniqueDuplicates.length > 0) {
    const errorFunc = getDataFromDB(MerchantsItemContractDb, [
      'payinsContract',
      'thresholdValidationErrors',
      'internalError',
    ]);

    return errorFunc(uniqueDuplicates);
  }

  return null;
}

function validateGroupOfThresholds(thresholds: Threshold[]): string[] {
  if (thresholds.length < 2) return [];

  const errors: string[] = [];
  const cardTypeMap: ThresholdMap = groupThresholdsByCardType(thresholds);

  Object.entries(cardTypeMap).forEach(
    ([
      cardType,
      ranges,
    ]: [
      TCardTypes,
      ThresholdRange[],
    ]): void => {
      if (ranges.length < 2) return;

      const sortedRanges = sortRangesByLower(ranges);
      errors.push(...checkForCollisionsAndGaps(cardType, sortedRanges));
    },
  );

  return errors;
}

export function validateThresholds(
  currentThreshold: Threshold,
  otherThresholds: Threshold[],
): string[] {
  const currentError: string = validateCurrentThreshold(currentThreshold);

  if (currentError) {
    return [currentError];
  }

  const errors: string[] = [];

  errors.push(...validateGroupOfThresholds([...otherThresholds, currentThreshold]));

  return errors;
}
