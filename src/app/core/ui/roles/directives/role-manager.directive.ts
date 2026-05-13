import { Directive } from '@angular/core';
import { FactoryResolveDirective } from '@noda-lib/utils/directives';
import { isJSType } from '@noda-lib/utils/handlers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { TUserRole } from '@store/modules/users/types/users.types';
import { RootStore } from '@store/store/classes/Store.model';

@Directive({
  standalone: true,
  selector: '[roleManager]',
})
export abstract class RoleManagerDirective extends FactoryResolveDirective<null> {
  private rootStore: Store<RootStore> = useRootStore();

  protected parseRoles(roles: TUserRole | TUserRole[]): TUserRole[] {
    return isJSType(roles, 'string') ? [roles] : roles;
  }

  protected isContainRole(roles: TUserRole[]): boolean {
    const { role: enumRole } = this.rootStore.store.get('user');
    const role: TUserRole = EnUserRole[enumRole] as TUserRole;

    return roles.includes(role);
  }
}
