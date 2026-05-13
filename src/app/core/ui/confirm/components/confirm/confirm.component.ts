import {
  AnimationCallbackEvent,
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { ConfirmDB } from '@core/ui/confirm/db/confirm.db';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import {
  TConfirmBtnType,
  TConfirmLoading,
  TConfirmOptions,
} from '@core/ui/confirm/types/confirm.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { condition } from '@noda-lib/utils/handlers';
import { TuiAppearanceOptions } from '@taiga-ui/core';

import { ConfirmImports } from './imports/confirm.imports';

@Component({
  selector: 'ng-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.scss'],
  imports: ConfirmImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmComponent implements OnInit {
  private confirmService: ConfirmService = inject(ConfirmService);

  public options: TConfirmOptions = getDataFromDB(ConfirmDB, ['default-confirm-options']);
  protected showLoading: TConfirmLoading = getDataFromDB(ConfirmDB, ['default-loading-state']);

  public isOpen: WritableSignal<boolean> = signal(false);

  ngOnInit(): void {
    queueMicrotask((): void => {
      this.isOpen.set(true);
    });
  }

  protected onClick(btnType: TConfirmBtnType): void {
    if (!this.showLoading[btnType]) {
      this.showLoading[btnType] = this.options.loading[btnType];

      const { primary, secondary }: TConfirmLoading = this.showLoading;
      const hasLoading: boolean = primary || secondary;

      this.confirmService.answer(btnType === 'primary', !hasLoading);

      if (!hasLoading) {
        this.isOpen.set(false);
      }
    }
  }

  protected closeWindow(): void {
    if (this.options.closable) {
      this.isOpen.set(false);
    }
  }

  protected onLeaveAnimation(event: AnimationCallbackEvent): void {
    this.hide();
    event.animationComplete();
  }

  protected hide(): void {
    if (!this.isOpen()) {
      this.confirmService.hideImmediately();
    }
  }

  protected onAnimationEnd(event: AnimationEvent): void {
    if (
      event.animationName.includes('opacity-toggle-out') ||
      (event.animationName.includes('opacity-toggle') && !this.isOpen())
    ) {
      this.hide();
    }
  }

  protected get primaryBtnAppearance(): TuiAppearanceOptions['appearance'] {
    return condition(this.options.isNegativeAction, 'accent', 'primary');
  }
}
