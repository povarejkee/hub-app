import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';

import { MerchantsDataService } from '../../services/merchants.data.service';
import { MerchantsPageImports } from './imports/merchants-page.imports';
import { MerchantsPageProviders } from './providers/merchants-page.providers';

@Component({
    selector: 'ng-merchants-page',
    templateUrl: './merchants-page.component.html',
    styleUrls: ['./merchants-page.component.scss'],
    imports: MerchantsPageImports,
    providers: MerchantsPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsPageComponent implements OnDestroy {
  constructor(private dataService: MerchantsDataService) {}

  ngOnDestroy() {
    this.dataService.destroy();
  }
}
