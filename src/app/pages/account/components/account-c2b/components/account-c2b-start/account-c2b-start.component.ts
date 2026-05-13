import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { RadioOption } from '@core/modules/form/classes/RadioOption';

import { EnC2BVariant } from '../../enums/account-c2b.enums';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { TAccountC2BRadioBtnParams } from '../../types/account-c2b.types';
import { AccountC2BStartImports } from './imports/account-c2b-start.imports';

@Component({
  selector: 'ng-account-c2b-start',
  templateUrl: './account-c2b-start.component.html',
  styleUrls: ['./account-c2b-start.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: AccountC2BStartImports,
})
export class AccountC2BStartComponent implements OnInit {
  public accountControl: UntypedFormControl;

  public radioOptions: RadioOption<EnC2BVariant, TAccountC2BRadioBtnParams>[] =
    this.viewService.getDataFromDB(['start', 'radio-options']);

  @Input() public loading: boolean = false;

  @Output('c2bRequest') private _c2bRequest = new EventEmitter<void>();
  @Output('goToSettings') private _goToSettings = new EventEmitter<void>();

  constructor(private viewService: AccountC2BViewService) {}

  ngOnInit(): void {
    this.initFormControl();
  }

  private initFormControl(): void {
    this.accountControl = new UntypedFormControl(null);
  }

  public select(value: EnC2BVariant): void {
    switch (value) {
      case EnC2BVariant.NOT_HAVE: {
        this._c2bRequest.emit();
        break;
      }
      case EnC2BVariant.HAVE: {
        this._goToSettings.emit();
        break;
      }
    }
  }
}
