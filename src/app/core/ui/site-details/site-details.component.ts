import {
  ChangeDetectionStrategy,
  Component,
  Input,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  signal,
  WritableSignal,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TWebsiteStatus } from '@core/types/websites.types';
import { SiteDetailsDb } from '@core/ui/site-details/db/site-details.db';
import { ISiteDetail } from '@core/ui/site-details/interfaces/ISiteDetail';
import { getDataFromDB } from '@noda-lib/utils/db';
import { condition } from '@noda-lib/utils/handlers';

import { SiteDetailsImports } from './imports/site-details.imports';

@Component({
    selector: 'ng-site-details',
    templateUrl: './site-details.component.html',
    styleUrls: ['./site-details.component.scss'],
    imports: SiteDetailsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SiteDetailsComponent implements OnInit {
  protected readonly siteDetails: ISiteDetail[] = getDataFromDB(SiteDetailsDb, ['site-details']);
  protected readonly statuses: TWebsiteStatus[] = getDataFromDB(SiteDetailsDb, [
    'statuses',
  ]);
  protected activeSite: WritableSignal<IWebsite> = signal(null);
  protected chosenStatus: WritableSignal<TWebsiteStatus> = signal(null);
  protected form: UntypedFormGroup;

  protected readonly editable: InputSignal<boolean> = input(false);
  protected readonly loading: InputSignal<boolean> = input(false);

  protected readonly save: OutputEmitterRef<IWebsite> = output<IWebsite>();
  protected readonly close: OutputEmitterRef<void> = output();

  @Input({ required: true, alias: 'activeSite' })
  private set _activeSite(value: IWebsite) {
    this.activeSite.set(value);

    this.setChosenStatus(value?.status);

    if (this.form) {
      this.updateForm();
    }
  }

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      comment: [
        null,
        [
          Validators.maxLength(255),
        ],
      ],
    });

    this.updateForm();
  }

  private updateForm(): void {
    this.form.reset({ comment: this.activeSite()?.comment });
  }

  private get isStatusChanged(): boolean {
    return this.chosenStatus() !== this.activeSite()?.status;
  }

  private get isCommentChanged(): boolean {
    return this.activeSite().comment !== this.form.get('comment')?.value;
  }

  protected get statusRequireComment(): boolean {
    return ['Rejected', 'ActionNeeded'].includes(this.chosenStatus());
  }

  protected get isSaveBtnDisabled(): boolean {
    return !this.isStatusChanged || (this.statusRequireComment && this.form.invalid);
  }

  public get hasChanges(): boolean {
    return this.isStatusChanged || this.isCommentChanged;
  }

  protected setChosenStatus(status: TWebsiteStatus): void {
    this.chosenStatus.set(status);
  }

  protected editSite(): void {
    const updatedSite: IWebsite = {
      ...this.activeSite(),
      ...condition(this.statusRequireComment, this.form.value, { comment: null }),
      status: this.chosenStatus(),
    };

    this.save.emit(updatedSite);
  }

  protected cancel(): void {
    this.close.emit();
  }
}
