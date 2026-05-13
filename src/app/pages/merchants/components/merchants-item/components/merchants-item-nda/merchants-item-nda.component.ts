import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { MIDocumentsRow } from '@page/merchants/components/merchants-item/classes/MIDocumentsRow';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsNda } from '@store/modules/documents/interfaces/IDocumentsNda';
import { Observable } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';

import { MerchantsItemBaseComponent } from '../merchants-item-base/merchants-item-base.component';
import { MerchantsItemNdaImports } from './imports/merchants-item-nda.imports';

@Component({
    selector: 'ng-merchants-item-nda',
    templateUrl: '../merchants-item-base/merchants-item-base.component.html',
    styleUrls: ['../merchants-item-base/merchants-item-base.component.scss'],
    imports: MerchantsItemNdaImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemNdaComponent extends MerchantsItemBaseComponent<IDocumentsNda> {
  public formType: 'nda' = 'nda';
  public documents$: TableRowsRequest$;

  public override get emptyMessage(): string {
    const ndaValue: IDocumentsNda = this.dataService.getStreamValue('nda$');

    switch (ndaValue?.status) {
      case EnDocumentsStatus['Not requested']:
        return 'Merchant hasn’t selected any option yet';

      case EnDocumentsStatus['Not required']:
        return 'Merchant doesn’t need signed NDA documentation';

      default:
        return 'No documents are requested';
    }
  }

  protected getFormDocument(value: IDocumentsNda): IDocument {
    return value;
  }

  protected getDocuments(): void {
    this.dataService.getMerchantNda();
  }

  protected getRowsRequest(): Observable<IPaginationData<MIDocumentsRow>> {
    const stream$: Observable<IDocumentsNda> = this.dataService.getStream('nda$');

    return stream$.pipe(
      filter(Boolean),
      take(1),
      map((merchantNda: IDocumentsNda) => {
        return this.transformToRows(merchantNda);
      }),
    );
  }
}
