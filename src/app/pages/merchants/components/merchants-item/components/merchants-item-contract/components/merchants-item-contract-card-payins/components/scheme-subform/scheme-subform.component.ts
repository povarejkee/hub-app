import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { MaskitoBuilder } from '@core/classes/MaskitoBuilder';
import { NUM_1B } from '@core/constants';
import { EnCurrency } from '@core/enums/currency.enum';
import { calculateMask } from '@core/handlers/mask.handlers';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { MaskitoOptions } from '@maskito/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { useApiHub } from '@noda-lib/utils/http';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import {
  TCardChip,
  TSchemeDropdownTemplate,
  TSchemeInfo,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { ContractApiHub } from '../../../../api';
import { SchemeSubformImports } from './imports';

@Component({
  selector: 'ng-scheme-subform',
  templateUrl: './scheme-subform.component.html',
  styleUrls: ['./scheme-subform.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: SchemeSubformImports,
  viewProviders: [ControlContainerProvider],
})
export class SchemeSubformComponent {
  protected dropdownOpen: WritableSignal<boolean> = signal(false);

  protected primaryCurrency: EnCurrency =
    useApiHub(ContractApiHub).cardPayinsContract$.value().primaryCurrency;

  protected readonly maxSchemeAmount: number = 3;

  protected numberMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
    min: 0,
    max: NUM_1B,
  });

  protected maskWithDefault: (
    defaultValue: string,
    optionalMask: MaskitoOptions,
  ) => MaskitoOptions = MaskitoBuilder.getMaskWithDefault;

  protected readonly schemeGroups: TSchemeInfo[] = getDataFromDB(MerchantsItemContractDb, [
    'payinsContract',
    'schemeGroups',
  ]);
  protected readonly cardChips: TCardChip[] = getDataFromDB(MerchantsItemContractDb, [
    'payinsContract',
    'cardChips',
  ]);

  protected actionTemplate: Signal<TSchemeDropdownTemplate> = computed(
    (): TSchemeDropdownTemplate => {
      switch (this.length()) {
        case 1:
          return 'dropdownOnlyDuplicate';
        case this.maxSchemeAmount:
          return 'dropdownOnlyDelete';
        default:
          return 'dropdownFullActions';
      }
    },
  );

  protected editable: InputSignal<boolean> = input(true);
  protected index: InputSignal<number> = input.required();
  protected length: InputSignal<number> = input.required();

  protected readonly delete: OutputEmitterRef<number> = output();
  protected readonly duplicate: OutputEmitterRef<number> = output();

  protected unmask(value: string): string {
    return value.replace(/\s/g, '');
  }

  protected onDuplicate(): void {
    this.duplicate.emit(this.index());
    this.dropdownOpen.set(false);
  }

  protected onDelete(): void {
    this.delete.emit(this.index());
    this.dropdownOpen.set(false);
  }
}
