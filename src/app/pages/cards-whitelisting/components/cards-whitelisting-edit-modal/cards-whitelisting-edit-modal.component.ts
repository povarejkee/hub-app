import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { TFormMode } from '@core/modules/form/types/form.types';
import { assign } from '@noda-lib/utils/handlers';
import { TCardsWhitelistingEditModalForm } from '@page/cards-whitelisting/types/cards-whitelisting.types';
import { ICardWhitelisting } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelisting.interface';

import { CardsWhitelistingEditModalImports } from './imports/cards-whitelisting-edit-modal.imports';

@Component({
  selector: 'ng-cards-whitelisting-edit-modal',
  templateUrl: './cards-whitelisting-edit-modal.component.html',
  styleUrls: ['./cards-whitelisting-edit-modal.component.scss'],
  imports: CardsWhitelistingEditModalImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsWhitelistingEditModalComponent implements OnInit {
  public form: FormGroup<TCardsWhitelistingEditModalForm>;

  @Input() public mode: TFormMode;
  @Input() public loading: boolean;
  @Input() public whitelisting: ICardWhitelisting;

  @Output('save') private _save = new EventEmitter<ICardWhitelisting>();
  @Output('close') private _close = new EventEmitter<void>();

  public get title(): string {
    return this.mode === 'create' ? 'Add item' : 'Edit item';
  }

  public get disabled(): boolean {
    return !this.form.valid || Object.values(this.form.value).every(v => !Boolean(v));
  }

  ngOnInit(): void {
    this.initForm();
  }

  public initForm(): void {
    this.form = new FormGroup({
      customerId: new FormControl(),
      cardNumber: new FormControl(null, this.cardNumberLengthValidator()),
      email: new FormControl(
        null,
        FormValidator.pattern(NSFormPattern.get('email'), 'emailPattern', true),
      ),
    });

    if (this.mode === 'edit') {
      this.form.patchValue(this.whitelisting);
    }
  }

  public close(): void {
    this._close.emit();
  }

  public submit(): void {
    const { cardNumber }: ICardWhitelisting = this.form.value as ICardWhitelisting;
    const item: ICardWhitelisting = {
      ...this.form.value,
      cardNumber: cardNumber ? cardNumber.replace(/\s/gi, '') : null,
    } as ICardWhitelisting;

    this._save.emit(assign(this.whitelisting, item));
  }

  private cardNumberLengthValidator(): ValidatorFn {
    return ({ value }: AbstractControl): ValidationErrors => {
      if (!value) {
        return null;
      }

      const errorCondition: boolean = value.replace(/[^\d]/gi, '').length !== 10;

      if (errorCondition) {
        return { length: true };
      }

      return null;
    };
  }
}
