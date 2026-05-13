import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind, OnChange } from '@noda-lib/utils/decorators';
import { TSignalState } from '@noda-lib/utils/managers';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { convertControlToListItemData } from '@page/onboardingV2/handlers';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import { TControlListItem } from '@page/onboardingV2/types';
import { TControlRoles, TControlType, TOnboardingControl } from '@store/modules/onboardingV2/types';

import { OnboardingControlListItemImports } from './imports';

@Component({
  selector: 'ng-onboarding-control-list-item',
  templateUrl: './onboarding-control-list-item.component.html',
  styleUrls: ['./onboarding-control-list-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingControlListItemImports,
})
export class OnboardingControlListItemComponent {
  private dataService: OnBoardingV2DataService = inject(OnBoardingV2DataService);
  protected readonly dataFlags: TSignalState<OnboardingV2DataFlags> =
    this.dataService.getFullSignalState('flags');
  protected readonly deletedId: Signal<string> = this.dataService.selectSignalState(
    'state',
    'deletedId',
  );

  public uboName: Record<TControlType, string> = getDataFromDB(OnboardingV2DB, [
    'control',
    'uboName',
  ]);

  protected itemData: WritableSignal<TControlListItem> = signal(null);
  protected dropdownOpen: WritableSignal<boolean> = signal(false);

  protected controlEntity: InputSignal<TOnboardingControl> = input.required();

  protected edit: OutputEmitterRef<TOnboardingControl> = output();
  protected delete: OutputEmitterRef<TOnboardingControl> = output();

  @OnChange('controlEntity')
  public onChangeControlEntity(entity: TOnboardingControl): void {
    this.itemData.set(convertControlToListItemData(entity));
  }

  @Bind()
  protected getRole(roles: TControlRoles): string {
    const uboName: string = this.uboName[this.controlEntity().type];

    switch (true) {
      case roles.isUboRole:
        return roles.ownershipPercentage ? `${uboName}, ${roles.ownershipPercentage}%` : uboName;
      case roles.isShareholderRole:
        return roles.ownershipPercentage ? `${uboName}, ${roles.ownershipPercentage}%` : uboName;
      case roles.isDirectorRole:
        return 'Director';
      case roles.isAuthorizedSignatoryRole:
        return 'Authorised signatory';
      default:
        return 'Information needed';
    }
  }

  protected onEdit(): void {
    this.edit.emit(this.controlEntity());
    this.dropdownOpen.set(false);
  }

  protected onDelete(): void {
    this.delete.emit(this.controlEntity());
    this.dropdownOpen.set(false);
  }
}
