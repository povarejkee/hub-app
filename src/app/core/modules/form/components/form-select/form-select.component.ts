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
import { FormSelectImports } from './imports/form-select.imports';

@Component({
  selector: 'ng-form-select',
  templateUrl: './form-select.component.html',
  styleUrls: ['./form-select.component.scss'],
  providers: [new FormControlProvider(FormSelectComponent)],
  imports: FormSelectImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormSelectComponent extends BaseFormControlComponent implements OnInit {
  @Input() public label: string = '';
  @Input() public options: SelectOption<any>[];
  @Input() public placeholder: string = 'Choose an option';
  @Input() public isShowEmptyOption: boolean = false;
  @Input() public loading: boolean = false;
  @Input('optionsRequest')
  public optionsRequest$: Observable<SelectOption<any>[]>;
  @Input() public type: 'async' | 'default' = 'default';
  @Input()
  public activeOptionCb: (opt: SelectOption) => boolean = _ => false;
  @Input()
  public disabledOptionCb: (opt: SelectOption) => boolean;

  @Output('change')
  private _change: EventEmitter<SelectOption> = new EventEmitter<SelectOption>();

  @ContentChild('triggerTpl', { read: TemplateRef })
  public triggerTpl: TemplateRef<TSelectOptionContext>;

  @ContentChild('optionTpl', { read: TemplateRef })
  public optionTpl: TemplateRef<SelectOption>;

  override ngOnInit(): void {
    super.ngOnInit();

    this.initByType();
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

  public setValue(value: any): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
    this._change.emit(this.value);
    this.detect();
  }

  public writeValue(value: unknown): void {
    this.value = value;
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
