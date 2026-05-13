import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  Inject,
  Injector,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { isJSType, randomid } from '@noda-lib/utils/handlers';
import { WINDOW } from '@noda-lib/utils/injection';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { SelectOption } from '../../classes/SelectOption';
import { TInputSelectOptions } from '../../types/form.types';
import { FormInputSelectImports } from './imports/form-input-select.imports';

@UntilDestroy()
@Component({
  selector: 'ng-form-input-select',
  template: '',
  imports: FormInputSelectImports,
  exportAs: 'geoSelectRef',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export abstract class FormInputSelectComponent extends BaseFormControlComponent implements OnInit {
  public id: string = randomid();
  public isShowOptionsList: boolean = false;

  @Input() public placeholder: string = 'Type your text';
  @Input() public emptyMessage: string = 'The list of options is empty...';
  @Input() public mask: string = '';
  @Input() public activeLabel: boolean = false;
  @Input() public prefix: string = null;
  @Input() public showMaskTyped: boolean = false;
  @Input() public minlength: number = null;
  @Input() public maxlength: number = null;
  @Input() public readonly: boolean = false;
  @Input() public copy: boolean = false;
  @Input() public options: TInputSelectOptions = [];
  @Input() public pasteHandler: (v: string) => void;

  @ViewChild('inputRef') private inputRef: ElementRef<HTMLInputElement>;

  @HostListener('document:click', ['$event.target'])
  documentClick(targetEl$: HTMLElement) {
    const isHostContain: boolean = Boolean(targetEl$.closest(`[data-id="${this.id}"]`));
    const isBlur: boolean = !isHostContain && this.isShowOptionsList;

    if (isBlur) {
      this.blur();
    }
  }

  constructor(
    protected injector: Injector,
    protected cdr: ChangeDetectorRef,
    @Inject(WINDOW) private window: TWindowDocument,
  ) {
    super(injector, cdr);
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  public setValue(value: any): void {
    this.value = value;
    this.onChange(value);
    this.cdr.detectChanges();
  }

  public copyValue(): void {
    this.window.navigator.clipboard.writeText(String(this.value));
  }

  public focus(): void {
    this.showOptionsList(true);
  }

  public selectOption(option: SelectOption): void {
    this.setValue(option.value);
    this.isShowOptionsList = false;
  }

  public blur(): void {
    this.onTouched();
    this.showOptionsList(false);
    this.cdr.detectChanges();
  }

  private showOptionsList(flag: boolean): void {
    this.isShowOptionsList = flag;
  }

  public paste(e: Event) {
    const { value } = e.target as HTMLInputElement;

    if (isJSType(this.pasteHandler, 'function')) this.pasteHandler(value);
  }

  public isDisabled(): boolean {
    return this.disabled || this.readonly;
  }
}
