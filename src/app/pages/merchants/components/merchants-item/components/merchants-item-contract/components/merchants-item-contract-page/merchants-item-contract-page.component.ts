import { ChangeDetectionStrategy, Component, inject, Signal } from '@angular/core';
import { Router } from '@angular/router';
import { IOption } from '@core/interfaces/IOption';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ContractProviders } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-page/providers';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemContractPageImports } from './imports';

@Component({
  selector: 'ng-merchants-item-contract-page',
  templateUrl: './merchants-item-contract-page.component.html',
  styleUrls: ['./merchants-item-contract-page.component.scss'],
  imports: MerchantsItemContractPageImports,
  providers: ContractProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractPageComponent {
  private readonly router: Router = inject(Router);

  private rootStore: Store<RootStore> = useRootStore();
  protected merchant: Signal<IMerchant> = this.rootStore.merchant;

  protected readonly options: IOption<['title', 'url']>[] = getDataFromDB(MerchantsItemContractDb, [
    'options',
  ]);

  protected backToMerchantInfo(): void {
    this.router.navigate([`merchants-list/${this.merchant().id}`]);
  }
}
