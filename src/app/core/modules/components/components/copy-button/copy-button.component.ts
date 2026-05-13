import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  signal,
  WritableSignal,
} from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, Observable, tap, timer } from 'rxjs';

import { EnCopyTooltip } from './enums/copyTooltip.enum';
import { CopyButtonImports } from './imports/copy-button.imports';

@UntilDestroy()
@Component({
    selector: 'ng-copy-button',
    templateUrl: './copy-button.component.html',
    styleUrls: ['./copy-button.component.scss'],
    imports: CopyButtonImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CopyButtonComponent {
  private readonly _tooltip$: BehaviorSubject<string> = new BehaviorSubject<string>(
    EnCopyTooltip.COPY,
  );
  public readonly tooltip$: Observable<string> = this._tooltip$.asObservable();
  private readonly _disabled$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  public readonly disabled$: Observable<boolean> = this._disabled$.asObservable();
  protected readonly showHint: WritableSignal<boolean> = signal(false);

  protected readonly content: InputSignal<string> = input.required();
  protected readonly showContent: InputSignal<boolean> = input(false);
  protected readonly hideIcon: InputSignal<boolean> = input(false);

  protected onBtnHover(value: boolean): void {
    this.showHint.set(value);
  }

  protected changeTooltipContent(): void {
    this._tooltip$.next(EnCopyTooltip.COPIED);
    this._disabled$.next(true);
    this.showHint.set(true);

    timer(1000)
      .pipe(
        tap((): void => {
          this._tooltip$.next(EnCopyTooltip.COPY);
          this._disabled$.next(false);
          this.showHint.set(false);
        }),
        untilDestroyed(this),
      )
      .subscribe();
  }
}
