import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { OnInitErrorPicker } from '@core/managers/interfaces/hooks/OnInitErrorPicker';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { Cache } from '@noda-lib/utils/decorators';
import { MerchantsViewService } from '@page/merchants/services/merchants.view.service';
import { MerchantSave } from '@store/modules/merchants/models/MerchantSave.model';
import { Observable } from 'rxjs';

import { MerchantsTableAddMerchantImports } from './imports/merchants-table-add-merchant.imports';

@Component({
    selector: 'ng-merchants-table-add-merchant',
    templateUrl: './merchants-table-add-merchant.component.html',
    styleUrls: ['./merchants-table-add-merchant.component.scss'],
    imports: MerchantsTableAddMerchantImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsTableAddMerchantComponent implements OnInit, OnInitErrorPicker {
  public form: UntypedFormGroup;

  public readonly rolesOptions: SelectOption[] = this.viewService.getDataFromDB([
    'table',
    'add-merchants',
    'roles',
  ]);

  @Input() public loading: boolean = false;
  @Input('pickErrorsCb') public pickErrorsCb: (formControlName: string) => Observable<string[]>;

  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<MerchantSave>();

  constructor(
    private fb: UntypedFormBuilder,
    private viewService: MerchantsViewService,
  ) {}

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      email: [
        null,
        [
          Validators.required,
          FormValidator.pattern(NSFormPattern.get('email'), 'emailPattern'),
        ],
      ],
      role: [null, Validators.required],
    });
  }

  @Cache()
  public pickFormControlErrors(formControlName: string): Observable<string[]> {
    return this.pickErrorsCb(formControlName);
  }

  public close(): void {
    if (!this.loading) this._close.emit();
  }

  public save(): void {
    const { email, role } = this.form.value;
    const merchant = new MerchantSave(email, role);

    this._save.emit(merchant);
  }
}
