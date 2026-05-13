import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TemplateRef,
} from '@angular/core';
import { Observable } from 'rxjs';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { SelectOption, TSelectOptionContext } from '../../classes/SelectOption';
import { FormMultipleSelectImports } from './imports/form-multiple-select.imports';

@Component({
  selector: 'ng-form-multiple-select',
  templateUrl: './form-multiple-select.component.html',
  styleUrls: ['./form-multiple-select.component.scss'],
  providers: [new FormControlProvider(FormMultipleSelectComponent)],
  imports: FormMultipleSelectImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMultipleSelectComponent extends BaseFormControlComponent implements OnInit {
  override onChange: (v: any[]) => void;
  public value: any[];

  @Input() public label: string = '';
  @Input() public options: SelectOption<any>[];
  @Input() public placeholder: string = 'Choose an option';
  @Input() public isShowEmptyOption: boolean = false;
  @Input() public loading: boolean = false;
  @Input() public areCurrencies: boolean = false;
  @Input('optionsRequest')
  public optionsRequest$: Observable<SelectOption<any>[]>;
  @Input() public type: 'async' | 'default' = 'default';
  @Input()
  public activeOptionCb: (opt: SelectOption) => boolean = _ => false;
  @Input()
  public disabledOptionCb: (opt: SelectOption) => boolean;

  @Output('change')
  private _change: EventEmitter<any> = new EventEmitter<any>();

  @ContentChild('triggerTpl', { read: TemplateRef })
  public triggerTpl: TemplateRef<TSelectOptionContext>;

  @ContentChild('optionTpl', { read: TemplateRef })
  public optionTpl: TemplateRef<SelectOption>;

  override ngOnInit(): void {
    super.ngOnInit();

    this.initByType();
  }

  override registerOnChange(cb: (v: any[]) => void): void {
    this.onChange = cb;
  }

  private initByType(): void {
    switch (this.type) {
      case 'async':
        this.setAsyncOptions();
        break;
    }
  }

  public get activeOpt(): SelectOption {
    return this.options?.find((opt: SelectOption) => opt.value === this.value);
  }

  public setValue(value: any[]): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
    this._change.emit(this.value);
    this.detect();
  }

  public writeValue(value: any[]): void {
    this.value = value.filter(Boolean);
    this.detect();
  }

  public isDisabledOption(option: SelectOption): boolean {
    if (!this.disabledOptionCb) return false;

    return this.disabledOptionCb(option);
  }

  private setAsyncOptions(): void {
    this.loading = true;

    this.optionsRequest$.subscribe((options: SelectOption[]) => {
      this.loading = false;
      this.options = options;

      this.detect();
    });
  }
}
