import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import { MyMerchantsPageImports } from './imports/my-merchants-page.imports';
import { MyMerchantsPageProviders } from './providers/my-merchants-page.providers';

@Component({
    selector: 'ng-my-merchants-page',
    templateUrl: './my-merchants-page.component.html',
    styleUrls: ['./my-merchants-page.component.scss'],
    imports: MyMerchantsPageImports,
    providers: MyMerchantsPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyMerchantsPageComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
