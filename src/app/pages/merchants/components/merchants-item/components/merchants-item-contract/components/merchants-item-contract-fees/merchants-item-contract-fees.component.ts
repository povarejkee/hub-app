import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  HostAttributeToken,
  inject,
  input,
  InputSignal,
  Signal,
  viewChildren,
} from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { randomid } from '@noda-lib/utils/handlers';
import { MerchantsItemContractThresholdComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-threshold/merchants-item-contract-threshold.component';

import { MerchantsItemContractFeesImports } from './imports/merchants-item-contract-fees.imports';

@Component({
  selector: 'ng-merchants-item-contract-fees',
  templateUrl: './merchants-item-contract-fees.component.html',
  styleUrls: ['./merchants-item-contract-fees.component.scss'],
  imports: MerchantsItemContractFeesImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractFeesComponent {
  private readonly fb: UntypedFormBuilder = inject(UntypedFormBuilder);
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  protected title: string = inject(new HostAttributeToken('title'));

  private readonly maxThreshold: number = 20;

  protected fees: InputSignal<UntypedFormArray> = input(null);
  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  private forms$: Signal<readonly MerchantsItemContractThresholdComponent[]> = viewChildren(
    'formThresholdRef',
    {
      read: MerchantsItemContractThresholdComponent,
    },
  );

  protected get disableThresholdAddition(): boolean {
    return this.fees()?.length >= this.maxThreshold;
  }

  private createFee(): UntypedFormGroup {
    return this.fb.group({
      id: randomid(),
      lowerThreshold: [null],
      upperThreshold: ['-'],
      feePercentage: [null, Validators.max(100)],
      feeFixAmount: [null],
    });
  }

  public addThreshold(): void {
    this.fees().push(this.createFee());

    this.fees()
      .at(this.fees().length - 2)
      ?.get('upperThreshold')
      .setValue(null, { emitEvent: false });

    this.markAsDirty();
    this.updateValidation();
  }

  public deleteThreshold(index: number): void {
    this.fees().removeAt(index);
    this.setDefaultsAfterDeletion();
    this.updateValidation();
  }

  private setDefaultsAfterDeletion(): void {
    this.fees().at(0).get('lowerThreshold').setValue(0, { emitEvent: false });

    this.fees()
      .at(this.fees().length - 1)
      .get('upperThreshold')
      .setValue('-', { emitEvent: false });
  }

  public updateValidation(): void {
    setTimeout(() => {
      this.forms$().forEach((form: MerchantsItemContractThresholdComponent) => {
        form.update();
      });

      this.detect();
    }, 0);
  }

  public detect(): void {
    this.cdr.detectChanges();
  }

  private markAsDirty(): void {
    this.fees().markAsDirty();
  }
}
