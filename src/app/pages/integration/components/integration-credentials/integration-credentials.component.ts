import { ChangeDetectionStrategy, Component, computed, Signal } from '@angular/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { IntegrationDB } from '@page/integration/db/integration.db';
import { ICredentialContent } from '@page/integration/interfaces/ICredentialContent';
import { TKey, TKeyFields } from '@page/integration/types/integration.types';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';

import { IntegrationCredentialsImports } from './imports/integration-credentials.imports';

@Component({
  selector: 'ng-integration-credentials',
  templateUrl: './integration-credentials.component.html',
  styleUrls: ['./integration-credentials.component.scss'],
  imports: IntegrationCredentialsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntegrationCredentialsComponent {
  public readonly credentials: ICredentialContent[] = getDataFromDB(IntegrationDB, [
    'cards',
    'credentials',
  ]);
  public readonly credentialKeys: TKeyFields[] = this.credentials.reduce<TKeyFields[]>(
    (acc, credential) => [...acc, ...credential.keys],
    [],
  );

  private rootStore: Store<RootStore> = useRootStore();
  public readonly keys: Signal<TKey> = computed(() => {
    const merchant: Signal<IMerchant> = this.rootStore.accountMerchant;

    if (!merchant()) return null;

    const keys: TKey = this.credentialKeys.reduce<TKey>((acc, key) => {
      acc[key] = merchant()[key];

      return acc;
      // eslint-disable-next-line @typescript-eslint/prefer-reduce-type-parameter
    }, {} as TKey);

    return keys;
  });
}
