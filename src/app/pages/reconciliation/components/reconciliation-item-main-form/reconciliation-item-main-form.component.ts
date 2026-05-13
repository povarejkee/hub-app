import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Bind } from '@noda-lib/utils/decorators';
import { isNullish } from '@noda-lib/utils/handlers';
import { ReconciliationViewService } from '@page/reconciliation/services/reconciliation.view.service';
import {
  TReconciliationItemModalMainFormDB,
  TReconciliationMainFormKeys,
} from '@page/reconciliation/types/reconciliation.types';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';

import { ReconciliationItemMainFormImports } from './imports/reconciliation-item-main-form.imports';

@Component({
    selector: 'ng-reconciliation-item-main-form',
    templateUrl: './reconciliation-item-main-form.component.html',
    styleUrls: ['./reconciliation-item-main-form.component.scss'],
    imports: ReconciliationItemMainFormImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReconciliationItemMainFormComponent {
  @Input() reconciliation: IReconciliation;

  private mainForm: TReconciliationItemModalMainFormDB = this.viewService.getDataFromDB([
    'table',
    'modal',
    'mainForm',
  ]);

  public includeKeys: TReconciliationMainFormKeys = Array.from(
    this.mainForm.labels.keys(),
  ) as TReconciliationMainFormKeys;

  constructor(private viewService: ReconciliationViewService) {}

  @Bind()
  public getFieldValue(field: keyof IReconciliation): string {
    const parser: (v: any) => string = this.mainForm.valueParsers.get(field);
    const value = this.reconciliation[field];

    if (isNullish(value)) {
      return '-';
    }

    if (parser) {
      return parser(value);
    } else if (['string', 'number'].includes(typeof value)) {
      return String(value);
    }

    console.warn(`Wrong value type: Probably you've missed a parser`);

    return '-';
  }

  public getFieldLabel(field: keyof IReconciliation): string {
    return this.mainForm.labels.get(field);
  }
}
