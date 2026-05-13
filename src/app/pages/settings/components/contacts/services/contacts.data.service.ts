import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ValueFormatter } from '@core/classes/ValueFormatter';
import { Bind } from '@noda-lib/utils/decorators';
import { useApiHub } from '@noda-lib/utils/http';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';

import { ContactsApiHub } from '../api';
import { IContactsFormData } from '../interfaces';
import { ContactsFormService } from './contacts.form.service';

@Injectable()
export class ContactsDataService {
  private formService: ContactsFormService = inject(ContactsFormService);

  private apiHub: ContactsApiHub = useApiHub(ContactsApiHub, {
    onDestroy: { abort: true, reset: true },
  });
  private rootStore: Store<RootStore> = useRootStore();

  @Bind()
  private afterGetContacts(contacts: IContactsFormData): void {
    this.formService.form.patchValue(contacts);
  }

  @Bind()
  private afterSaveContacts(contacts: IContactsFormData): void {
    const user: IUser = this.rootStore.store.get('user');

    this.apiHub.getContacts$.value.set(contacts);
    this.rootStore.store.patch({ user: { ...user, email: contacts.businessEmail } });
    this.formService.form.patchValue(contacts);
    this.formService.asyncValidation.clearErrors();
    this.formService.toggleFormDisabled();
  }

  @Bind()
  private afterSaveError(errors: HttpErrorResponse): void {
    this.formService.asyncValidation.initializeErrors(errors, this.formService.form);
  }

  public getContacts(): void {
    this.apiHub.getContacts$.send({
      connect: { next: this.afterGetContacts },
    });
  }

  public saveContacts(contacts: IContactsFormData): void {
    const model: IContactsFormData = this.transformFormDataToModel(contacts);

    this.apiHub.saveContacts$.send(model, {
      connect: {
        next: this.afterSaveContacts,
        error: this.afterSaveError,
      },
    });
  }

  private transformFormDataToModel(data: IContactsFormData): IContactsFormData {
    return {
      ...data,
      telegram: ValueFormatter.telegram(data.telegram, 'remove'),
    };
  }
}
