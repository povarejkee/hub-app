import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { MIDocumentsRow } from '@page/merchants/components/merchants-item/classes/MIDocumentsRow';
import { MerchantsItemBaseComponent } from '@page/merchants/components/merchants-item/components/merchants-item-base/merchants-item-base.component';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { Observable } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';

import { MerchantsItemAgreementTableImports } from './imports/merchants-item-agreement-table.imports';

@Component({
    selector: 'ng-merchants-item-agreement-table',
    templateUrl: '../merchants-item-base/merchants-item-base.component.html',
    styleUrls: ['../merchants-item-base/merchants-item-base.component.scss'],
    imports: MerchantsItemAgreementTableImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemAgreementTableComponent extends MerchantsItemBaseComponent<IDocumentsAgreement> {
  public formType: 'agreement' = 'agreement';
  public documents$: TableRowsRequest$;

  protected getFormDocument(value: IDocumentsAgreement): IDocument {
    return value.document;
  }

  protected getDocuments(): void {
    this.dataService.getMerchantAgreement();
  }

  protected getRowsRequest(): Observable<IPaginationData<MIDocumentsRow>> {
    const stream$: Observable<IDocumentsAgreement> = this.dataService.getStream('agreement$');

    return stream$.pipe(
      filter(Boolean),
      take(1),
      map(({ document }: IDocumentsAgreement) => {
        return this.transformToRows(document);
      }),
    );
  }
}
