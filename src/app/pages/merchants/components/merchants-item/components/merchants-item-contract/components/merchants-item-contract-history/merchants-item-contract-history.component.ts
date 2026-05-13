import { formatDate } from '@angular/common';
import { ChangeDetectionStrategy, Component, Signal, TemplateRef, viewChild } from '@angular/core';
import { EnApp } from '@core/enums/app.enum';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ITableComponent } from '@core/ui/table/interfaces/ITableComponent';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { getDataFromDB } from '@noda-lib/utils/db';
import { ApiHub, ConnectionRef, useApiHub } from '@noda-lib/utils/http';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { TContractHistoryQuery } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-history.types';
import { IContract } from '@store/modules/contract/interfaces/IContract';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';

import { IContractHistoryItem } from '../../interfaces/IContractHistoryItem';
import { MerchantsItemContractHistoryImports } from './imports/merchants-item-contract-history.imports';

@Component({
  selector: 'ng-merchants-item-contract-history',
  templateUrl: './merchants-item-contract-history.component.html',
  styleUrls: ['./merchants-item-contract-history.component.scss'],
  imports: MerchantsItemContractHistoryImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractHistoryComponent {
  private contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub, {
    onDestroy: { reset: true },
  });
  public saveContractRef: ConnectionRef = this.contractApiHub.saveContract$.connect({
    next: ({ comment }: IContract): void => this.afterSaveContract(comment),
  });

  private rootStore: Store<RootStore> = useRootStore();
  private merchant: Signal<IMerchant> = this.rootStore.merchant;
  private username: string = this.rootStore.store.get('accountMerchant').name;

  public history$: TableRowsRequest$<IContractHistoryItem> = this.getContractHistory();

  public columns: TableColumn[] = getDataFromDB(MerchantsItemContractDb, [
    'history',
    'table',
    'columns',
  ]);

  private createdAtTpl$: Signal<TemplateRef<any>> = viewChild('createdAtTpl', {
    read: TemplateRef,
  });
  private merchantTpl$: Signal<TemplateRef<any>> = viewChild('managerTpl', {
    read: TemplateRef,
  });
  private commentTpl$: Signal<TemplateRef<any>> = viewChild('commentTpl', {
    read: TemplateRef,
  });

  private tableRef$: Signal<ITableComponent> = viewChild('tableRef', {
    read: TableComponent,
  });

  public getCellTemplate(columnName: string): TemplateRef<any> {
    switch (columnName) {
      case 'createdAt': {
        return this.createdAtTpl$();
      }
      case 'manager': {
        return this.merchantTpl$();
      }
      case 'comment':
      default: {
        return this.commentTpl$();
      }
    }
  }

  private afterSaveContract(comment: string): void {
    const update = (rows: IPaginationData<IContractHistoryItem>) => {
      const updItems: IContractHistoryItem[] = (rows.items = [
        {
          createdAt: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', EnApp.DATE_LOCALE),
          manager: this.username,
          comment,
        },
        ...rows.items,
      ]);

      return new PaginationData(updItems, rows.totalItems);
    };

    this.tableRef$().updateRows(update);
    this.tableRef$().setParams({ pageNumber: 0 });
  }

  private getContractHistory(): TableRowsRequest$<IContractHistoryItem> {
    return (query: TContractHistoryQuery) => {
      return this.contractApiHub.getContractsHistory$.request({
        urlOptions: { params: { merchantId: this.merchant().id }, query },
      });
    };
  }
}
