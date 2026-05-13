import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  Signal,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountDataFlags } from '@page/account/states/account.data.flags';
import { IComment, TCommentsModalMode, TFromPage } from '@page/account/types/account.types';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { RootStore } from '@store/store/classes/Store.model';

import { CommentsModalImports } from './imports/comments-modal.imports';

@Component({
    selector: 'ng-comments-modal',
    templateUrl: './comments-modal.component.html',
    styleUrls: ['./comments-modal.component.scss'],
    imports: CommentsModalImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommentsModalComponent implements OnInit, OnDestroy {
  private fb: UntypedFormBuilder = inject(UntypedFormBuilder);
  private accountDataService: AccountDataService = inject(AccountDataService);
  private merchantsItemDataService: MerchantsItemDataService = inject(MerchantsItemDataService);

  private rootStore: Store<RootStore> = useRootStore();
  public comments: Signal<IComment[]> = this.rootStore.comments;

  public readonly dataFlags: AccountDataFlags = this.accountDataService.getFullState('flags');

  public form: UntypedFormGroup;

  @Input() public currentDocument: IDocument;
  @Input() public mode: TCommentsModalMode = 'default';
  @Input() private from: TFromPage = 'my-account';

  @Output('close')
  public _close: EventEmitter<void> = new EventEmitter<void>();
  @Output('add')
  public _add: EventEmitter<string> = new EventEmitter<string>();

  ngOnInit(): void {
    this.initForm();
    this.getComments();
  }

  ngOnDestroy(): void {
    this.rootStore.store.patch({ comments: null });
    this.unsubscribeFromComments();
  }

  public get isEnableAddComment(): boolean {
    const { commentAllowed, status } = this.currentDocument;

    const notDone: boolean = EnDocumentsStatus[status] !== 'Done';
    const isDefaultMode: boolean = this.mode === 'default';
    const fullCondition: boolean = commentAllowed && notDone && isDefaultMode;

    return fullCondition;
  }

  public get disabled(): boolean {
    return isDisabledForm(this.form);
  }

  public close(): void {
    this._close.emit();
  }

  public submit(): void {
    const { comment } = this.form.value;

    this._add.emit(comment);
    this.form.markAsPristine();
  }

  private initForm(): void {
    this.form = this.fb.group({
      comment: null,
    });
  }

  private getComments(): void {
    const { id: documentId } = this.currentDocument;

    switch (this.from) {
      case 'my-account':
        this.accountDataService.getComments(documentId);
        break;

      case 'merchant-item':
        this.merchantsItemDataService.getComments(documentId);
        break;
    }
  }

  private unsubscribeFromComments(): void {
    switch (this.from) {
      case 'my-account':
        this.accountDataService.unsubscribeByTypes(['get-comments']);
        break;

      case 'merchant-item':
        this.merchantsItemDataService.unsubscribeByTypes(['get-comments']);
        break;
    }
  }
}
