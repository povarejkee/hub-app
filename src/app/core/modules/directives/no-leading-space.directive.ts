import { DestroyRef, Directive, ElementRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { trim } from '@noda-lib/utils/handlers';
import { filter, fromEvent, merge, Observable, tap } from 'rxjs';

import { TInputField } from '../form/types/form.types';

@Directive({
  selector: '[ngNoLeadingSpaces]',
  standalone: true,
})
export class NoLeadingSpaceDirective implements OnInit {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private readonly rootElement: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);

  private paste$: Observable<ClipboardEvent> = fromEvent<ClipboardEvent>(
    this.rootElement.nativeElement,
    'paste',
    {
      capture: true,
    },
  ).pipe(
    filter((event: ClipboardEvent) => this.isTargetInputField(event)),
    tap((event: ClipboardEvent) => this.handlePaste(event)),
  );

  private keyDown$: Observable<KeyboardEvent> = fromEvent(
    this.rootElement.nativeElement,
    'keydown',
    {
      capture: true,
    },
  ).pipe(
    filter((event: KeyboardEvent) => this.keyboardEventFilter(event)),
    tap((event: KeyboardEvent) => event.preventDefault()),
  );

  ngOnInit(): void {
    this.initSubscribers();
  }

  private initSubscribers(): void {
    merge(this.keyDown$, this.paste$).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  private isTargetInputField(event: Event): boolean {
    const target: TInputField = event.target as TInputField;

    return target?.classList.contains('t-input') || target?.hasAttribute('tuitextfieldlegacy');
  }

  private keyboardEventFilter(event: KeyboardEvent): boolean {
    const target: TInputField = event.target as TInputField;
    const isTuiInput: boolean = this.isTargetInputField(event);
    const isLeadingSpace: boolean = event.key === ' ' && target?.selectionStart === 0;

    return isTuiInput && isLeadingSpace;
  }

  private handlePaste(event: ClipboardEvent): void {
    const target: TInputField = event.target as TInputField;
    const text: string = event.clipboardData?.getData('text') ?? '';
    const trimmedText: string = trim(text);

    if (!target || trimmedText === text) return;

    event.preventDefault();

    const start: number = target.selectionStart ?? 0;
    const end: number = target.selectionEnd ?? 0;

    target.setRangeText(trimmedText, start, end, 'end');
    target.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
