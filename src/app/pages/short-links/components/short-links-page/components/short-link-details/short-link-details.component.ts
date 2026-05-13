import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  inject,
  input,
  InputSignal,
  Renderer2,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { TBadgeAppearance } from '@noda-lib/assets/components';
import { Initialize, OnChange } from '@noda-lib/utils/decorators';
import { ShortLinksDataService } from '@page/short-links/services/short-links.data.service';
import { ShortLinksViewService } from '@page/short-links/services/short-links.view.service';
import { ShortLinksDataFlags } from '@page/short-links/states/short-links.data.flags';
import { TAccountActionError, TShortLinkAction } from '@page/short-links/types/short-links.types';
import { IShortLinksItem } from '@store/modules/short-links/interfaces/IShortLinks';
import { jsPDF } from 'jspdf';

import { ShortLinkDetailsImports } from './imports';

@Component({
  selector: 'ng-short-link-details',
  templateUrl: './short-link-details.component.html',
  styleUrls: ['./short-link-details.component.scss'],
  imports: ShortLinkDetailsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShortLinkDetailsComponent {
  private readonly alerts: AlertService = inject(AlertService);
  private readonly confirmService: ConfirmService = inject(ConfirmService);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly document: Document = inject(DOCUMENT);
  private readonly dataService: ShortLinksDataService = inject(ShortLinksDataService);
  private readonly viewService: ShortLinksViewService = inject(ShortLinksViewService);
  private readonly renderer: Renderer2 = inject(Renderer2);

  public dataFlags: ShortLinksDataFlags = this.dataService.getFullState('flags');

  public activeLinkControl: FormControl<boolean> = new FormControl();

  public confirmOptions: TConfirmOptions = this.viewService.getDataFromDB([
    'details',
    'confirmOptions',
  ]);

  protected details: InputSignal<IShortLinksItem> = input.required();
  protected item: InputSignal<IShortLinksItem> = input();

  @OnChange('item')
  public onChangeItem(value: IShortLinksItem): void {
    if (!value) {
      return;
    }

    if (this.details()?.id !== value.id) {
      this.dataService.getDetailsShortLinkByID(value.id, value.merchantId);
    }

    this.activeLinkControl.setValue(value.isActive);
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions(['deactivate-link'])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type }: TShortLinkAction): void => {
        switch (type) {
          case 'deactivate-link': {
            this.afterDeactivate();
            break;
          }
        }
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors(['deactivate-link'])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type }: TAccountActionError): void => {
        switch (type) {
          case 'error-deactivate-link': {
            this.afterDeactivate();
            break;
          }
        }
      });
  }

  public async handleOpenModal($event: Event): Promise<void> {
    $event.preventDefault();

    const confirmation: boolean = await this.confirmService.confirm(this.confirmOptions);

    if (confirmation) {
      this.dataService.deactivateShortLink(this.details().id, this.details().merchantId);
    } else {
      this.confirmService.hidePopup();
    }
  }

  public copyLink($event: Event, text: string): void {
    $event.stopPropagation();

    const textarea: HTMLTextAreaElement = this.renderer.createElement('textarea');
    this.renderer.setProperty(textarea, 'value', text);

    this.renderer.appendChild(this.document.body, textarea);

    textarea.select();

    this.document.execCommand('copy');
    this.alerts.open('Link copied!');

    this.renderer.removeChild(this.document.body, textarea);
  }

  public downloadPDF(name: string): void {
    const canvas: HTMLCanvasElement = this.document.querySelector('canvas');
    const imgData: string = canvas.toDataURL('image/png');

    const pdf: jsPDF = new jsPDF();
    pdf.addImage(imgData, 'PNG', 10, 10, 180, 180);
    pdf.save(`qr_${name}.pdf`);
  }

  public getBadgeAppearance(paymentStatus: string): TBadgeAppearance {
    return paymentStatus.toLocaleLowerCase() === 'paid' ? 'success' : 'warning';
  }

  private afterDeactivate(): void {
    this.confirmService.hidePopup();
  }
}
