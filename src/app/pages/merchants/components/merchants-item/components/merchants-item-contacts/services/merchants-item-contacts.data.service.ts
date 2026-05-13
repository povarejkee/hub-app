import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ValueFormatter } from '@core/classes/ValueFormatter';
import { Bind } from '@noda-lib/utils/decorators';
import { useApiHub } from '@noda-lib/utils/http';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemContactsApiHub } from '../api';
import { IMerchantsItemContactsFormData } from '../interfaces';
import { MerchantsItemContactsFormService } from './merchants-item-contacts.form.service';

@Injectable()
export class MerchantsItemContactsDataService {
  private formService: MerchantsItemContactsFormService = inject(MerchantsItemContactsFormService);

  private apiHub: MerchantsItemContactsApiHub = useApiHub(MerchantsItemContactsApiHub, {
    onDestroy: { abort: true, reset: true },
  });
  private rootStore: Store<RootStore> = useRootStore();

  private merchantId: string = this.rootStore.store.get('merchant').id;

  @Bind()
  private afterGetContacts(contacts: IMerchantsItemContactsFormData): void {
    this.formService.form.patchValue(contacts);
  }

  @Bind()
  private afterSaveContacts(contacts: IMerchantsItemContactsFormData): void {
    const accountMerchantId: string = this.rootStore.store.get('accountMerchant').id;
    const isSelfEdit: boolean = this.merchantId === accountMerchantId;

    if (isSelfEdit) {
      const user: IUser = this.rootStore.store.get('user');

      this.rootStore.store.patch({ user: { ...user, email: contacts.businessEmail } });
    }

    this.apiHub.getContacts$.value.set(contacts);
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
      urlOptions: { params: { merchantId: this.merchantId } },
      connect: { next: this.afterGetContacts },
    });
  }

  public saveContacts(contacts: IMerchantsItemContactsFormData): void {
    const model: IMerchantsItemContactsFormData = this.transformFormDataToModel(contacts);

    this.apiHub.saveContacts$.send(model, {
      urlOptions: { params: { merchantId: this.merchantId } },
      connect: {
        next: this.afterSaveContacts,
        error: this.afterSaveError,
      },
    });
  }

  private transformFormDataToModel(
    data: IMerchantsItemContactsFormData,
  ): IMerchantsItemContactsFormData {
    return {
      ...data,
      telegram: ValueFormatter.telegram(data.telegram, 'remove'),
    };
  }
}
