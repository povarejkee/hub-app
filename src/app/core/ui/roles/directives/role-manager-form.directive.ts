import {
  ChangeDetectorRef,
  Directive,
  ElementRef,
  Injector,
  Input,
  Renderer2,
} from '@angular/core';
import { NgControl, UntypedFormGroup } from '@angular/forms';
import { isJSType, nativeElement } from '@noda-lib/utils/handlers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { TUserRole } from '@store/modules/users/types/users.types';
import { RootStore } from '@store/store/classes/Store.model';

@Directive({
  standalone: true,
  selector: '[roleManagerDirective]',
})
export abstract class RoleManagerFormDirective {
  private rootStore: Store<RootStore> = useRootStore();

  @Input('rolesElementType')
  protected type: 'any' | 'control' | 'form' = 'any';
  @Input('formGroup') protected formGroup: UntypedFormGroup;

  constructor(
    private injector: Injector,
    private renderer: Renderer2,
    private el$: ElementRef,
    private cdr: ChangeDetectorRef,
  ) {}

  protected parseRoles(roles: TUserRole | TUserRole[]): TUserRole[] {
    return isJSType(roles, 'string') ? [roles] : roles;
  }

  protected isContainRole(roles: TUserRole[]): boolean {
    const { role: enumRole } = this.rootStore.store.get('user');
    const role: TUserRole = EnUserRole[enumRole] as TUserRole;

    return roles.includes(role);
  }

  private getDisabledState(): boolean {
    switch (this.type) {
      case 'form': {
        return this.formGroup.disabled;
      }
      case 'control': {
        return this.injector.get(NgControl).disabled;
      }
      case 'any': {
        const el$: HTMLButtonElement = nativeElement(this.el$);

        return el$.hasAttribute('role-disabled');
      }
    }
  }

  protected disable(): void {
    switch (this.type) {
      case 'form': {
        this.disableFormGroup();
        break;
      }
      case 'control': {
        this.disableFormControl();
        break;
      }
      case 'any': {
        this.disableAny();
        break;
      }
    }

    this.cdr.detectChanges();
  }

  private disableFormGroup(): void {
    this.formGroup.disable();
  }

  private disableFormControl(): void {
    const control: NgControl = this.injector.get(NgControl);

    control.valueAccessor.setDisabledState(true);
  }

  private disableAny(): void {
    const el$: HTMLElement = nativeElement(this.el$);

    this.renderer.setAttribute(el$, 'role-disabled', 'true');
  }
}
