import { Injectable } from '@angular/core';
import { assign } from '@noda-lib/utils/handlers';
import { ExtendsFactory, ServiceManager, State } from '@noda-lib/utils/managers';
import { BehaviorSubject } from 'rxjs';

import { TableColumnV2 } from '../classes/TableColumnV2';
import { TableV2DB } from '../db/table.db';
import { TableV2ViewState } from '../states/table-v2.view.state';

@Injectable()
export class TableV2ViewService extends ExtendsFactory(
  State({
    state: TableV2ViewState,
    db: TableV2DB,
  }),
  ServiceManager<['detect', 'streams'], null, TableV2ViewService>(),
) {
  public columns$: BehaviorSubject<TableColumnV2[]> = new BehaviorSubject<TableColumnV2[]>([]);

  public initColumns(columns: TableColumnV2[]): void {
    const defaultColumns: TableColumnV2[] = columns.map(c => assign(c));

    this.emitToStream('columns$', defaultColumns);
  }

  public getColumnByProp(prop: string): TableColumnV2 {
    const columns: TableColumnV2[] = this.getStreamValue('columns$');

    return columns.find(c => c.prop === prop);
  }

  public updateColumns(columns: TableColumnV2[]): void {
    this.emitToStream('columns$', columns);
    this.detectChanges('default');
  }
}
