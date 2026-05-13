import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { TImagePayload } from '@core/ui/file/types/file.types';
import { trimStringValues } from '@noda-lib/utils/handlers';
import { ILegalDocsAdd } from '@page/account/interfaces/ILegalDocsAdd';
import { TAccountLegalDocsAddForm } from '@page/account/types/account.types';

import { AccountLegalDocsAddImports } from './imports/account-legal-docs-add.imports';

@Component({
    selector: 'ng-account-legal-docs-add',
    templateUrl: './account-legal-docs-add.component.html',
    styleUrls: ['./account-legal-docs-add.component.scss'],
    imports: AccountLegalDocsAddImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountLegalDocsAddComponent implements OnInit {
  @Input() public loading: boolean;

  @Output('close') public _close = new EventEmitter<void>();
  @Output('add') public _add = new EventEmitter<ILegalDocsAdd>();

  public form: FormGroup<TAccountLegalDocsAddForm>;

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null),
      description: new FormControl(null),
      comment: new FormControl(null),
      file: new FormControl(null),
    });
  }

  public close(): void {
    if (!this.loading) {
      this._close.emit();
    }
  }

  public changeFile(upload: FileUpload<null, TImagePayload>): void {
    const { file }: FileUpload = upload;

    this.form.patchValue({ file });
  }

  public get disabled(): boolean {
    return isDisabledForm(this.form);
  }

  public submit(): void {
    const document: ILegalDocsAdd = this.getValidatedValue();

    this._add.emit(document);
    this.form.markAsPristine();
  }

  private getValidatedValue(): ILegalDocsAdd {
    const document: ILegalDocsAdd = trimStringValues(this.form.value as ILegalDocsAdd);

    return document;
  }
}
