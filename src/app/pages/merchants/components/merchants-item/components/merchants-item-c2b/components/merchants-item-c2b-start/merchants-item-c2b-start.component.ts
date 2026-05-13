import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';

import { MerchantsItemC2BStartImports } from './imports/merchants-item-c2b-start.imports';

@Component({
    selector: 'ng-merchants-item-c2b-start',
    templateUrl: './merchants-item-c2b-start.component.html',
    styleUrls: ['./merchants-item-c2b-start.component.scss'],
    imports: MerchantsItemC2BStartImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemC2BStartComponent implements OnInit {
  @Input() public settings: IAccountBankSettings;

  @Output() public enter = new EventEmitter<void>();

  constructor() {}

  ngOnInit(): void {}
}
