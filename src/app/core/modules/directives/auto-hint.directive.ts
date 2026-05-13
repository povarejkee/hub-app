import {
  Directive,
  effect,
  EffectRef,
  ElementRef,
  inject,
  input,
  InputSignal,
  signal,
  WritableSignal,
} from '@angular/core';
import { getHintForTruncText } from '@core/handlers/hint.handlers';

@Directive({
  standalone: true,
  selector: '[ngAutoHint]',
  exportAs: 'autoHint',
})
export class AutoHintDirective {
  private el: ElementRef<HTMLElement> = inject(ElementRef);
  public hint: WritableSignal<string | null> = signal(null);

  protected text: InputSignal<string> = input<string>('', { alias: 'ngAutoHint' });

  private changeTextEffect: EffectRef = effect(() => {
    const headerText = this.text();
    const headerElement = this.el.nativeElement;

    if (!headerText || !headerElement) {
      this.hint.set(null);

      return;
    }

    this.hint.set(getHintForTruncText(headerElement, headerText));
  });
}
