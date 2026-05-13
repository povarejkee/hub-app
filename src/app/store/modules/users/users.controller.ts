import { Injectable } from '@angular/core';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { ICallingCode } from './interfaces/ICallingCode';
import { IUser } from './interfaces/IUser';
import { IUserContacts } from './interfaces/IUserContacts';
import { UsersControllerFlags } from './state/users.controller.flags';
import { UsersApiService } from './users.api.service';

@Injectable()
export class UsersController extends ExtendsFactory(State({ flags: UsersControllerFlags })) {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(private usersService: UsersApiService) {
    super();
  }

  public getCallingCodes(url: string = '@/users/callingCodes'): Observable<ICallingCode[]> {
    const isLoad: boolean = this.getState('flags', 'isLoadCallingCodes');

    if (!isLoad) {
      this.setState('flags', 'isLoadCallingCodes', true);

      this.usersService.getCallingCodes(url).subscribe((callingCodes: ICallingCode[]) => {
        this.rootStore.store.patch({ callingCodes });
      });
    }

    return this.rootStore.store.toRx('callingCodes');
  }

  public saveContacts(userContacts: IUserContacts): Observable<void> {
    return this.usersService.saveContacts(userContacts).pipe(
      tap(() => {
        const user: IUser = this.rootStore.store.get('user');
        const updatedUser: IUser = { ...user, contact: userContacts };

        this.rootStore.store.patch({ user: updatedUser });
      }),
    );
  }

  public getCurrentUser(): Observable<IUser> {
    return this.usersService
      .getCurrentUser()
      .pipe(tap((user: IUser) => this.rootStore.store.patch({ user })));
  }
}
