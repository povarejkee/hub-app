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
import { ControlValueAccessor } from '@angular/forms';
import { UntilDestroy } from '@ngneat/until-destroy';
import { nativeElement, randomid } from '@noda-lib/utils/handlers';
import { TWindowDocument, WINDOW } from '@noda-lib/utils/injection';
import { BehaviorSubject, Observable } from 'rxjs';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { SelectOption, TSelectOptionContext } from '../../classes/SelectOption';
import { TAutocomplete, TInput } from '../../types/form.types';
import { FormAutocompleteImports } from './imports/form-autocomplete.imports';
import { FormAutocompleteProviders } from './providers/form-autocomplete.providers';

@UntilDestroy()
@Component({
  selector: 'ng-form-autocomplete',
  templateUrl: './form-autocomplete.component.html',
  styleUrls: ['./form-autocomplete.component.scss'],
  providers: [new FormControlProvider(FormAutocompleteComponent), ...FormAutocompleteProviders],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: FormAutocompleteImports,
})
export class FormAutocompleteComponent
  extends BaseFormControlComponent
  implements ControlValueAccessor, AfterViewInit
{
  public id: string = randomid();
  public inputValue: any = this.value;
  public isShowOptions: boolean = false;
  public options$: BehaviorSubject<any[]> = new BehaviorSubject([]);
  public selectedOption: SelectOption = null;

  @Input() public placeholder: string = 'Type your text';
  @Input() public mask: string;
  @Input() public prefix: string;
  @Input() public activeLabel: boolean = false;
  @Input() public handleChildren: boolean = true;
  @Input() public copy: boolean = false;
  @Input() public type: TAutocomplete = 'default';
  @Input() public inputType: TInput = 'text';
  @Input() public options: SelectOption[] = [];
  @Input() public loading: boolean = false;
  @Input() public hideLoader: boolean = false;
  @Input()
  public inputValueFormatter: (opt: SelectOption) => string = (opt: SelectOption) => opt.value;

  @Input('optionsRequest')
  public optionsRequest$: Observable<SelectOption<any>[]>;

  @Output()
  public optionClick: EventEmitter<SelectOption> = new EventEmitter<SelectOption>();

  @ContentChild('optionTpl', { read: TemplateRef })
  public optionTpl: TemplateRef<SelectOption>;

  @ContentChild('prefixTpl', { read: TemplateRef })
  public prefixTpl: TemplateRef<TSelectOptionContext>;

  @ViewChild('inputRef', { read: ElementRef })
  public $inputRef: ElementRef<HTMLInputElement>;

  @HostListener('body:click', ['$event.target'])
  private hideOptionsList(el$: HTMLElement): void {
    const document: Document = this.injector.get(DOCUMENT);
    const parentElement: HTMLElement = el$.closest(`[data-autocomplete="${this.id}"]`);
    const isClose: boolean = !Boolean(parentElement);
    const isNotActive: boolean = document.activeElement !== this.$input;

    if (isClose && this.isShowOptions && isNotActive) {
      this.blur();
    }
  }

  ngAfterViewInit(): void {
    this.initAutoCompleteOptions();
  }

  private initAutoCompleteOptions(): void {
    switch (this.type) {
      case 'async':
        this.setAsyncOptions();
        break;

      default: {
        this.initDefaultOptions();
      }
    }
  }

  private initDefaultOptions(): void {
    this.updateOptions(this.options);

    setTimeout(() => {
      this.updateInputValue(this.value);
    }, 0);
  }

  private setAsyncOptions(): void {
    this.loading = true;

    this.optionsRequest$.subscribe((options: SelectOption[]) => {
      this.loading = false;
      this.updateOptions(options);
      this.updateInputValue(this.value);
      this.detect();
    });
  }

  private get $input(): HTMLInputElement {
    return this.$inputRef && nativeElement(this.$inputRef);
  }

  public setValue(value: any): void {
    this.value = value;
    this.onChange(value);
    this.updateInputValue(value);
    this.toggleOptionsState(false);
    this.detect();
  }

  public writeValue(value: any): void {
    this.value = value;
    this.updateInputValue(value);
  }

  public selectOption(option: SelectOption): void {
    this.setValue(option.value);
    this.optionClick.emit(option);
    this.selectedOption = { ...option };
  }

  public copyValue(): void {
    const window: TWindowDocument = this.injector.get(WINDOW);

    window.navigator.clipboard.writeText(this.value);
  }

  public blur(): void {
    const value: string = this.$input.value === '' ? null : this.value;

    this.onTouched();
    this.setValue(value);
  }

  public toggleOptionsState(isShowOptions: boolean): void {
    this.isShowOptions = isShowOptions;
  }

  protected updateOptions(options: any[]): void {
    this.options$.next(options);
  }

  protected updateInputValue(value: any): void {
    const options: SelectOption[] = this.options$.getValue();
    const currentOption: SelectOption = options.find((opt: SelectOption) => opt.value === value);

    this.inputValue = currentOption ? this.inputValueFormatter(currentOption) : null;

    if (this.$input) {
      this.$input.value = this.inputValue;
    }

    this.cdr.detectChanges();
  }
}
