import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  Signal,
  viewChild,
} from '@angular/core';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { TAllowStatus } from '@core/modules/form/types/form.types';
import { ConfirmDB } from '@core/ui/confirm/db/confirm.db';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { getDataFromDB } from '@noda-lib/utils/db';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { useApiHub } from '@noda-lib/utils/http';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemContactsApiHub } from './api';
import { MerchantsItemContactsImports } from './imports';
import { IMerchantsItemContactsFormData } from './interfaces';
import { MerchantsItemContactsProviders } from './providers';
import { MerchantsItemContactsDataService } from './services/merchants-item-contacts.data.service';
import { MerchantsItemContactsFormService } from './services/merchants-item-contacts.form.service';

@Component({
  selector: 'ng-merchants-item-contacts',
  templateUrl: './merchants-item-contacts.component.html',
  styleUrls: ['./merchants-item-contacts.component.scss'],
  imports: MerchantsItemContactsImports,
  providers: MerchantsItemContactsProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContactsComponent implements OnInit, IDeactivateComponent {
  private dataService: MerchantsItemContactsDataService = inject(MerchantsItemContactsDataService);
  private confirmService: ConfirmService = inject(ConfirmService);

  protected readonly formService: MerchantsItemContactsFormService = inject(
    MerchantsItemContactsFormService,
  );
  protected readonly apiHub: MerchantsItemContactsApiHub = useApiHub(MerchantsItemContactsApiHub);

  private readonly unsavedChangesConfirmOptions: TConfirmOptions = getDataFromDB(ConfirmDB, [
    'default-confirm-options',
  ]);
  private readonly rootStore: Store<RootStore> = useRootStore();
  private readonly isAdmin: boolean =
    this.rootStore.store.get('user').role === EnUserRole.Administrator;

  private readonly deactivateRef$: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });

  ngOnInit(): void {
    this.dataService.getContacts();
  }

  protected onSetDisabledState(state: TAllowStatus): void {
    if (state === 'enabled') {
      !this.isAdmin && this.formService.disableEmail();
    }
  }

  public async cancel(): Promise<void> {
    if (!this.formService.form.dirty) {
      this.formService.toggleFormDisabled();

      return;
    }

    const confirmation: boolean = await this.confirmService.confirm(
      this.unsavedChangesConfirmOptions,
    );

    if (confirmation) {
      this.formService.returnFormToInitialState(this.apiHub.getContacts$.value());
      this.formService.toggleFormDisabled();
    } else {
      this.confirmService.hidePopup();
    }
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$()?.canDeactivate();
  }

  public get isDisabledDeactivate(): boolean {
    return !this.formService.isFormDisabled() && !this.formService.form.pristine;
  }

  public submit(): void {
    if (this.formService.form.invalid) {
      this.formService.overrideErrorStrategyService.setError();
      updateTreeValidity(this.formService.form);
      scrollToElement('.contacts assets-control .ng-invalid');

      return;
    }

    if (this.formService.form.pristine) {
      this.formService.toggleFormDisabled();

      return;
    }

    const formData: IMerchantsItemContactsFormData = this.formService.form.getRawValue();

    this.dataService.saveContacts(formData);
  }
}
