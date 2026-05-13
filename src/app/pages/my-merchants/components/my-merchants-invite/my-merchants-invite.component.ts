import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, Validators } from '@angular/forms';
import { OnInitErrorPicker } from '@core/managers/interfaces/hooks/OnInitErrorPicker';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { Cache } from '@noda-lib/utils/decorators';
import { InviteLink } from '@store/modules/merchants/interfaces/InviteLink';
import { IResellerSave } from '@store/modules/merchants/interfaces/IResellerSave';
import { Observable } from 'rxjs';

import { MyMerchantsInviteImports } from './imports/my-merchants-invite.imports';

@Component({
    selector: 'ng-my-merchants-invite',
    templateUrl: './my-merchants-invite.component.html',
    styleUrls: ['./my-merchants-invite.component.scss'],
    imports: MyMerchantsInviteImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyMerchantsInviteComponent implements OnInit, OnInitErrorPicker {
  public linkControl: UntypedFormControl;
  public emailControl: UntypedFormControl;

  @Input() public loading: boolean = false;
  @Input() public link: InviteLink;
  @Input('pickErrorsCb') public pickErrorsCb: (formControlName: string) => Observable<string[]>;

  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<IResellerSave>();

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit() {
    this.initControls();
  }

  private initControls(): void {
    this.linkControl = this.fb.control({ value: null, disabled: true });
    this.emailControl = this.fb.control(null, [
      Validators.required,
      FormValidator.pattern(NSFormPattern.get('email'), 'emailPattern'),
    ]);
  }

  @Cache()
  public pickFormControlErrors(formControlName: string): Observable<string[]> {
    return this.pickErrorsCb(formControlName);
  }

  public close(): void {
    if (!this.loading) this._close.emit();
  }

  public save(): void {
    const { value: email } = this.emailControl;

    this._save.emit({ email });
  }
}
