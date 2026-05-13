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

import { ContactsApiHub } from './api';
import { ContactsImports } from './imports';
import { IContactsFormData } from './interfaces';
import { ContactsProviders } from './providers';
import { ContactsDataService } from './services/contacts.data.service';
import { ContactsFormService } from './services/contacts.form.service';

@Component({
  selector: 'ng-contacts',
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.scss'],
  imports: ContactsImports,
  providers: ContactsProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsComponent implements OnInit, IDeactivateComponent {
  private dataService: ContactsDataService = inject(ContactsDataService);
  private confirmService: ConfirmService = inject(ConfirmService);

  protected readonly formService: ContactsFormService = inject(ContactsFormService);
  protected readonly apiHub: ContactsApiHub = useApiHub(ContactsApiHub);

  private unsavedChangesConfirmOptions: TConfirmOptions = getDataFromDB(ConfirmDB, [
    'default-confirm-options',
  ]);
  private readonly deactivateRef$: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });

  ngOnInit(): void {
    this.dataService.getContacts();
  }

  protected onSetDisabledState(state: TAllowStatus): void {
    if (state === 'enabled') {
      this.formService.disableEmail();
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

    const formData: IContactsFormData = this.formService.form.getRawValue();

    this.dataService.saveContacts(formData);
  }
}
