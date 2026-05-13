import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { assign, isEqual } from '@noda-lib/utils/handlers';
import { WelcomeViewService } from '@page/welcome/services/welcome.view.service';
import { TWelcomeContactOption } from '@page/welcome/types/welcome.types';
import { IManager, IManagerContact } from '@store/modules/managers/interfaces/IManager';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

import { WelcomeManagerImports } from './imports/welcome-manager.imports';

@Component({
    selector: 'ng-welcome-manager',
    templateUrl: './welcome-manager.component.html',
    styleUrls: ['./welcome-manager.component.scss'],
    imports: WelcomeManagerImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomeManagerComponent implements OnInit {
  public contacts: TWelcomeContactOption[] = [];

  public descriptions: Record<'noda' | 'personal', string> = this.viewService.getDataFromDB([
    'manager',
    'descriptions',
  ]);

  @Input() public manager: IManager;
  @Input() public merchant: IMerchant;

  constructor(private viewService: WelcomeViewService) {}

  ngOnInit(): void {
    this.transformContacts();
  }

  private transformContacts(): void {
    const contacts: TWelcomeContactOption[] = this.viewService.getDataFromDB([
      'manager',
      'contacts',
    ]);

    this.contacts = this.manager.contacts.reduce(
      (accum: TWelcomeContactOption[], managerContact: IManagerContact) => {
        const contact = contacts.find((c: TWelcomeContactOption) =>
          isEqual(c.id, managerContact.type),
        );

        if (contact) {
          contact.params.item = assign(managerContact);
          accum.push(contact);
        }

        return accum;
      },
      [],
    );
  }
}
