import { ChangeDetectionStrategy, Component, TemplateRef, ViewChild } from '@angular/core';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { Cache } from '@noda-lib/utils/decorators';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { SettlementRefillsAndNettingsDataService } from '@page/settlement/components/settlement-refills-and-nettings/services/settlement-refills-and-nettings.data.service';
import { SettlementRefillsAndNettingsViewService } from '@page/settlement/components/settlement-refills-and-nettings/services/settlement-refills-and-nettings.view.service';
import { SettlementRefillsAndNettingsViewState } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.view.state';
import {
  TRefillsAndNettingsIcon,
  TRefillsAndNettingsValue,
} from '@page/settlement/components/settlement-refills-and-nettings/types/refills-and-nettings.types';
import { EnRefillsAndNettingsType } from '@store/modules/settlement/enums/settlement.enums';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { RootStore } from '@store/store/classes/Store.model';

import { SettlementRefillsAndNettingsTableImports } from './imports/settlement-refills-and-nettings-table.imports';

@Component({
    selector: 'ng-settlement-refills-and-nettings-table',
    templateUrl: './settlement-refills-and-nettings-table.component.html',
    styleUrls: ['./settlement-refills-and-nettings-table.component.scss'],
    imports: SettlementRefillsAndNettingsTableImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettlementRefillsAndNettingsTableComponent {
  private filter: (columns: TableColumn[], isSale: boolean) => TableColumn[] =
    this.viewService.getDataFromDB(['table', 'filter']);

  // I've tried to solve the problem through the stream, this.store.select , but for some reason in the template only the first variable encountered there has a value, for example, when using two *ngIf="isSale$ | async" the value was only in the first ngIf
  private rootStore: Store<RootStore> = useRootStore();
  public readonly isSale: boolean = this.rootStore.store.get('user')?.role === EnUserRole.Sale;

  public columns: TableColumn[] = this.filter(
    this.viewService.getDataFromDB(['table', 'columns']),
    this.isSale,
  );

  public refillsAndNettings$: TableRowsRequest$<IRefillsAndNettings> =
    this.dataService.getRefillsAndNettings();

  public viewState: SettlementRefillsAndNettingsViewState = this.viewService.getFullState('state');

  @ViewChild('tableRef', { read: TableComponent })
  private $tableRef: TableComponent;

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private $defaultCellTpl: TemplateRef<null>;

  @ViewChild('typeCellTpl', { read: TemplateRef })
  private $typeCellTpl: TemplateRef<null>;

  @ViewChild('currencyCellTpl', { read: TemplateRef })
  private $currencyCellTpl: TemplateRef<null>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  private $statusCellTpl: TemplateRef<null>;

  @ViewChild('actionsCellTpl', { read: TemplateRef })
  private $actionsCellTpl: TemplateRef<null>;

  constructor(
    private dataService: SettlementRefillsAndNettingsDataService,
    private viewService: SettlementRefillsAndNettingsViewService,
  ) {}

  @Cache()
  public getTypeIcon(type: EnRefillsAndNettingsType): TRefillsAndNettingsIcon {
    switch (type) {
      case EnRefillsAndNettingsType.Refill:
        return 'read_more';

      case EnRefillsAndNettingsType.Netting:
        return 'call_split';
    }
  }

  public getCellTemplate(columnName: string): TemplateRef<null> {
    switch (columnName) {
      case 'type':
        return this.$typeCellTpl;

      case 'currency':
        return this.$currencyCellTpl;

      case 'status':
        return this.$statusCellTpl;

      case 'actions':
        return this.$actionsCellTpl;

      default: {
        return this.$defaultCellTpl;
      }
    }
  }

  public openCreatingForm(formType: TRefillsAndNettingsValue): void {
    this.viewService.setFormType(formType);
    this.viewService.setFormMode('create');
  }

  public openEditingForm(row: IRefillsAndNettings): void {
    const formType: TRefillsAndNettingsValue = this.getFormType(row);

    this.dataService.emitToStream('formData$', row);
    this.viewService.setFormType(formType);
    this.viewService.setFormMode('edit');

    this.setSelectedMerchantOption(row);
  }

  private getFormType(row: IRefillsAndNettings): TRefillsAndNettingsValue {
    switch (row.type) {
      case EnRefillsAndNettingsType.Refill:
        return 'refill';

      case EnRefillsAndNettingsType.Netting:
        return 'netting';
    }
  }

  private setSelectedMerchantOption(row: IRefillsAndNettings): void {
    const { merchantName, merchantId, currency }: IRefillsAndNettings = row;

    this.dataService.setSignalState(
      'state',
      'selectedMerchantOption',
      new SelectOption(merchantName, merchantName, {
        name: merchantName,
        id: merchantId,
        currency,
      }),
    );
  }
}
