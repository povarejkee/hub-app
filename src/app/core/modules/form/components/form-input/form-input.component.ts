import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Injector,
  Input,
  input,
  InputSignal,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { ValidatorFn } from '@angular/forms';
import { LegacyFloatLabelType as FloatLabelType } from '@angular/material/legacy-form-field';
import { EnMask } from '@core/enums/mask.enums';
import { MaskitoOptions, maskitoTransform } from '@maskito/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { condition, isJSType, isNotNullish, trim } from '@noda-lib/utils/handlers';
import { TWindowDocument, WINDOW } from '@noda-lib/utils/injection';

import { BaseFormControlComponent } from '../../classes/BaseFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { FormDB, TFormInputValidator } from '../../db/form.db';
import { TInput, TMask } from '../../types/form.types';
import { FormInputImports } from './imports/form-input.imports';
import { FormInputProviders } from './providers/form-input.providers';

@Component({
  selector: 'ng-form-input',
  templateUrl: './form-input.component.html',
  styleUrls: ['./form-input.component.scss'],
  providers: [new FormControlProvider(FormInputComponent), ...FormInputProviders],
  imports: FormInputImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormInputComponent extends BaseFormControlComponent implements OnInit, AfterViewInit {
  public _placeholder: string = 'Type your text';
  public get placeholder(): string {
    return this._placeholder;
  }

  protected trimmed: InputSignal<boolean> = input(true);

  @Input()
  public set placeholder(value: string) {
    if (isNotNullish(value)) {
      this._placeholder = value;
    }
  }

  @Input() public type: TInput = 'text';
  @Input() public autocomplete: string;
  @Input() public activeLabel: boolean = false;
  @Input() public prefix: string = null;
  @Input() public min: number = null;
  @Input() public max: number = null;
  @Input() public minlength: number = null;
  @Input() public maxlength: number = null;
  @Input() public step: number | string = 1;
  @Input() public copy: boolean = false;
  @Input() public mask: string = null;
  @Input() public maskitoOptions: MaskitoOptions = null;
  @Input() public maskType: TMask = 'default';
  @Input() public maskPatterns: any = null;
  @Input() public showMaskTyped: boolean = false;
  @Input() public dropSpecialCharacters: boolean = true;
  @Input() public allowNegativeNumbers: boolean = false;
  @Input() public thousandSeparator: string = '';
  @Input() public validators: TFormInputValidator[] = [];
  @Input() public float: number = 0;
  @Input() public email: boolean = false;
  @Input() public country: string = null;
  @Input() public currency: string;
  @Input() public encrypt: boolean = false;
  @Input() public placeHolderCharacter: string;
  @Input() public pasteHandler: (v: string) => void;
  @Input() public floatLabel: FloatLabelType = 'auto';
  @Input() public hint: string = null;
  @Input() public hideLoader: boolean = false;
  @Input() public hintMessages: string[];

  @Output('blur')
  private _blur: EventEmitter<string> = new EventEmitter<string>();

  @ViewChild('inputRef', { read: ElementRef })
  public inputRef$: ElementRef<HTMLInputElement>;

  constructor(
    protected injector: Injector,
    protected cdr: ChangeDetectorRef,
    @Inject(WINDOW) private window: TWindowDocument,
  ) {
    super(injector, cdr);
  }

  override ngOnInit(): void {
    super.ngOnInit();
    this.initMaskByType(this.maskType);
  }

  public ngAfterViewInit(): void {
    this.initValidators();
    this.initMaskito();
  }

  private initMaskito(): void {
    if (isNotNullish(this.maskitoOptions)) {
      this.formControl.control.setValue(maskitoTransform(this.value || '', this.maskitoOptions));
    }
  }

  private initValidators(): void {
    const validatorsArray: ValidatorFn[] = this.validators
      .map((key: TFormInputValidator) => {
        const validator: ValidatorFn = getDataFromDB(FormDB, ['validator', key]);

        return validator;
      })
      .filter(Boolean);

    this.formControl.control.addValidators(validatorsArray);
    this.formControl.control.markAsPristine({ onlySelf: true });
  }

  private initMaskByType(maskType: TMask): void {
    const enMaskField: keyof typeof EnMask = maskType
      ?.toUpperCase()
      .replace(/-/g, '_') as keyof typeof EnMask;

    this.mask = EnMask[enMaskField];
  }

  public isExistRange(): boolean {
    const isExistRange: boolean = isJSType(this.maxlength, 'number');

    return isExistRange;
  }

  public setValue(value: string): void {
    const newValue: string = condition(this.trimmed(), trim(value), value) || this.resetVal;

    this.value = newValue;
    this.onChange(newValue);
    this.updateCustomErrors(null);
    this.detect();
  }

  public copyValue(): void {
    this.window.navigator.clipboard.writeText(this.value);
  }

  public writeValue(value: any): void {
    this.value = value;

    this.detect();
  }

  public blur(input$: HTMLInputElement): void {
    this.onTouched();
    if (this.trimmed()) {
      input$.value = trim(input$.value);
    }

    if (Boolean(input$.value)) {
      this._blur.emit(input$.value);
    }
  }

  public paste(e: Event): void {
    const { value } = e.target as HTMLInputElement;

    if (isJSType(this.pasteHandler, 'function')) {
      (this.pasteHandler as (v: string) => void)(value);
    }
  }
}
