import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  DOCUMENT,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { BaseFormControlComponent } from '@core/modules/form/classes/BaseFormControlComponent';
import { FormControlProvider } from '@core/modules/form/classes/FormControlProvider';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { nativeElement, randomid } from '@noda-lib/utils/handlers';
import { BehaviorSubject, fromEvent, Observable, Subscription } from 'rxjs';
import { debounceTime, filter, pluck, switchMap, tap } from 'rxjs/operators';

import { FormSearchImports } from './imports/form-search.imports';

@Component({
  selector: 'ng-form-search',
  templateUrl: './form-search.component.html',
  styleUrls: ['../form-autocomplete/form-autocomplete.component.scss'],
  providers: [new FormControlProvider(FormSearchComponent)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: FormSearchImports,
})
export class FormSearchComponent extends BaseFormControlComponent implements AfterViewInit {
  public isShowOptions: boolean = false;
  public id: string = randomid();
  public options$: BehaviorSubject<SelectOption[]> = new BehaviorSubject<SelectOption[]>([]);

  public searchSub$: Subscription;

  @Input() public encrypt: boolean = false;
  @Input() public requestFunction: (value: string) => Observable<SelectOption<any>[]>;
  @Input() private debounceTime: number = 500;

  @Output() public optionClick: EventEmitter<SelectOption> = new EventEmitter<SelectOption>();

  @ContentChild('optionTpl', { read: TemplateRef })
  public $optionTpl: TemplateRef<SelectOption>;

  @ViewChild('inputRef', { read: ElementRef })
  public $inputRef: ElementRef<HTMLInputElement>;

  @HostListener('body:click', ['$event.target'])
  private closeOptionsList($el: HTMLElement): void {
    const document: Document = this.injector.get(DOCUMENT);
    const parentElement: HTMLElement = $el.closest(`[data-search="${this.id}"]`);
    const isClose: boolean = !Boolean(parentElement);
    const isNotActive: boolean = document.activeElement !== this.$input;

    if (isClose && this.isShowOptions && isNotActive) {
      this.blur();
    }
  }

  ngAfterViewInit(): void {
    this.initSearchSub();
  }

  setValue(value: string): void {
    // todo merchantValidator, без queueMicrotask валидатор не сработает
    queueMicrotask(() => {
      this.value = value;
      this.onChange(value);
      this.detect();
    });
  }

  writeValue(value: string): void {
    this.value = value;
  }

  public focus(): void {
    const options: SelectOption[] = this.options$.getValue();

    if (options?.length) {
      this.toggleOptionsState(true);
    }

    if (this.searchSub$.closed) {
      this.initSearchSub();
    }
  }

  private blur(): void {
    this.onTouched();
    this.toggleOptionsState(false);
    this.stopSearching();
  }

  public selectOption(option: SelectOption): void {
    this.setValue(option.value);
    this.updateOptions([option]);

    this.optionClick.emit(option);
  }

  public toggleOptionsState(flag: boolean): void {
    this.isShowOptions = flag;
  }

  private initSearchSub(): void {
    this.searchSub$ = fromEvent(this.$input, 'input')
      .pipe(
        pluck('target', 'value'),
        filter((value: string) => value.length >= 2),
        debounceTime(this.debounceTime),
        tap(() => {
          this.loading = true;
          this.detect();
        }),
        filter(() => Boolean(this.requestFunction)),
        switchMap((value: string) => this.requestFunction(value)),
      )
      .subscribe((options: SelectOption[]) => {
        this.loading = false;
        this.toggleOptionsState(true);

        if (options.length) {
          this.updateOptions(options);
        }

        this.detect();
      });
  }

  private updateOptions(options: SelectOption[]): void {
    this.options$.next(options);
  }

  private stopSearching(): void {
    if (this.searchSub$) {
      this.searchSub$.unsubscribe();
      this.loading = false;
    }
  }

  private get $input(): HTMLInputElement {
    return this.$inputRef && nativeElement(this.$inputRef);
  }
}
