import { UntypedFormGroup } from '@angular/forms';

import { EnMerchantsItemContractGroupsKeys } from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/merchants-item-contract.enum';
import { TEnumValues } from '@noda-lib/utils/types';
import { IContractFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractFormComponent';

export class ContractForm {
  constructor(
    public name: TEnumValues<typeof EnMerchantsItemContractGroupsKeys>,
    public form: UntypedFormGroup,
    public component: IContractFormComponent
  ) {}
}
