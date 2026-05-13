import { Injectable } from '@angular/core';
import { ApiHub, useApiHub } from '@noda-lib/utils/http';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { IContract } from '@store/modules/contract/interfaces/IContract';

@Injectable()
export class ContractService {
  private contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub, {
    onDestroy: { abort: true },
  });

  public getContract(merchantId: string): void {
    this.contractApiHub.getContract$.send({
      urlOptions: { params: { merchantId } },
    });
  }

  public saveContract(merchantId: string, contract: IContract, comment: string): void {
    this.contractApiHub.saveContract$.send(
      { ...contract, comment },
      {
        urlOptions: { params: { merchantId } },
        connect: {
          next: (newContract: IContract): void => this.afterSaveContract(newContract),
        },
      },
    );
  }

  private afterSaveContract(contract: IContract): void {
    this.contractApiHub.getContract$.value.set(contract);
  }
}
