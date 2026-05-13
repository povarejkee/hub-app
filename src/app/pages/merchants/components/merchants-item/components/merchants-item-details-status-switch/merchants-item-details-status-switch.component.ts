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
import { Store, useRootStore } from '@noda-lib/utils/store';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { MerchantsItemViewService } from '@page/merchants/components/merchants-item/services/merchants-item.view.service';
import { EnCompanyStatus } from '@store/modules/account/enums/account.enums';
import { TCompanyStatus } from '@store/modules/account/types/account.types';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemDetailsStatusSwitchImports } from './imports';

@Component({
    selector: 'ng-merchants-item-details-status-switch',
    templateUrl: './merchants-item-details-status-switch.component.html',
    styleUrls: ['./merchants-item-details-status-switch.component.scss'],
    imports: MerchantsItemDetailsStatusSwitchImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemDetailsStatusSwitchComponent {
  protected readonly statuses: (keyof typeof EnCompanyStatus)[] = this.viewService.getDataFromDB([
    'statuses',
  ]);
  protected dropdownOpen: WritableSignal<boolean> = signal(false);

  protected readonly isChangedStatus: InputSignal<boolean> = input(false);
  protected readonly onChangeStatus: OutputEmitterRef<TCompanyStatus> = output<TCompanyStatus>();

  private rootStore: Store<RootStore> = useRootStore();

  protected companyStatus: Signal<TCompanyStatus> = computed(
    () => this.rootStore.merchantCompany()?.companyDetails.status,
  );

  constructor(
    private dataService: MerchantsItemDataService,
    private viewService: MerchantsItemViewService,
  ) {}

  protected setStatus(status: TCompanyStatus): void {
    this.dataService.setCompanyDetailsStatus(status);
    this.dropdownOpen.set(false);
  }
}
