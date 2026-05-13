import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { RadioOption } from '@core/modules/form/classes/RadioOption';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { assign } from '@noda-lib/utils/handlers';
import { isMultiCurrenciesMode } from '@page/account/components/account-c2b/shared/handlers/c2b.shared.handlers';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';

import { MerchantsItemC2BViewService } from '../../services/merchants-item-c2b.view.service';
import {
  TMerchantsItemC2BFormMode,
  TMerchantsItemC2BNotification,
} from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BCurrenciesComponent } from '../merchants-item-c2b-currencies/merchants-item-c2b-currencies.component';
import { MerchantsItemC2BSettlementsComponent } from '../merchants-item-c2b-settlements/merchants-item-c2b-settlements.component';
import { MerchantsItemC2BFormImports } from './imports/merchants-item-c2b-form.imports';

@Component({
    selector: 'ng-merchants-item-c2b-form',
    templateUrl: './merchants-item-c2b-form.component.html',
    styleUrls: ['./merchants-item-c2b-form.component.scss'],
    imports: MerchantsItemC2BFormImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemC2BFormComponent implements OnInit {
  public mode: TMerchantsItemC2BFormMode;
  public typeControl: UntypedFormControl;
  public notification: TMerchantsItemC2BNotification;
  public typeRadioOptions: RadioOption[] = this.viewService.getDataFromDB([
    'form',
    'type-radio-options',
  ]);

  @Input() public settings: IAccountBankSettings;

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  public deactivateRef$: DeactivateDirective;
  @ViewChild('currenciesFormRef', { read: MerchantsItemC2BCurrenciesComponent })
  private currenciesFormRef$: MerchantsItemC2BCurrenciesComponent;
  @ViewChild('settlementsFormRef', {
    read: MerchantsItemC2BSettlementsComponent,
  })
  private settlementsFormRef$: MerchantsItemC2BSettlementsComponent;

  constructor(
    private cdr: ChangeDetectorRef,
    private viewService: MerchantsItemC2BViewService,
  ) {}

  ngOnInit(): void {
    this.initMode();
    this.initTypeControl();
    this.initNotification();
  }

  private initMode(): void {
    const { value, helpRequested }: IAccountBankSettingsState = this.settings.state;

    switch (true) {
      case value === EnAccountBankSettingsValue.NotSet: {
        this.mode = 'create';
        break;
      }
      case helpRequested: {
        this.mode = 'help-request';
        break;
      }
      default: {
        this.mode = 'edit';
      }
    }
  }

  private initTypeControl(): void {
    const value: boolean = isMultiCurrenciesMode(this.settings.state.value);

    this.typeControl = new UntypedFormControl(value);
  }

  private initNotification(): void {
    const {
      value,
      helpRequested,
      helpRequestedOn: date,
    }: IAccountBankSettingsState = this.settings.state;

    if (helpRequested) {
      const type = value === EnAccountBankSettingsValue.NotSet ? 'help-no-set' : 'change-request';
      const notification: TMerchantsItemC2BNotification = this.viewService.getDataFromDB([
        'notifications',
        type,
      ]);

      this.notification = assign(notification, { date });
    }
  }

  public get loading(): boolean {
    return this.currentFormInstance?.loading;
  }

  private get isCurrenciesMode(): boolean {
    return this.typeControl.value;
  }

  private get currentFormInstance():
    | MerchantsItemC2BCurrenciesComponent
    | MerchantsItemC2BSettlementsComponent {
    return this.isCurrenciesMode ? this.currenciesFormRef$ : this.settlementsFormRef$;
  }

  public get isDisabledDeactivate(): boolean {
    return !this.currentFormInstance?.canDeactivate() || !this.typeControl.pristine;
  }

  public afterRequest(): void {
    this.typeControl.reset(this.typeControl.value);
    this.cdr.detectChanges(); // ? Для корректной работы Change Detection у ngDeactivateRef
    this.back();
  }

  public async back(): Promise<void> {
    const isCanDeactivate: boolean = await this.deactivateRef$.canDeactivate();

    if (isCanDeactivate) this.viewService.changeStep('settings');
  }
}
