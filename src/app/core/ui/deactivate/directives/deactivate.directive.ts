import { Directive, HostListener, input, InputSignal } from '@angular/core';
import { ConfirmDB } from '@core/ui/confirm/db/confirm.db';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { getDataFromDB } from '@noda-lib/utils/db';

import { IDeactivateComponent } from '../interfaces/IDeactivateComponent';

@Directive({
  standalone: true,
  selector: '[ngDeactivate]',
  exportAs: 'ngDeactivateRef',
})
export class DeactivateDirective implements Pick<IDeactivateComponent, 'canDeactivate'> {
  protected ngDeactivate: InputSignal<boolean> = input(false);
  protected ngDeactivateOptions: InputSignal<TConfirmOptions> = input(
    getDataFromDB(ConfirmDB, [
      'default-confirm-options',
    ]),
  );

  constructor(private confirmService: ConfirmService) {}

  @HostListener('window:beforeunload')
  private beforeunload(): boolean {
    return !this.ngDeactivate();
  }

  public async canDeactivate(): Promise<boolean> {
    return this.ngDeactivate()
      ? this.confirmService.confirm(this.ngDeactivateOptions())
      : Promise.resolve(true);
  }
}
