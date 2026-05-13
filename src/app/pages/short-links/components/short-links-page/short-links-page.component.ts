import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  Signal,
  viewChild,
} from '@angular/core';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { Bind } from '@noda-lib/utils/decorators';
import { ShortLinksDataService } from '@page/short-links/services/short-links.data.service';
import { ShortLinksDataFlags } from '@page/short-links/states/short-links.data.flags';
import { ShortLinksDataState } from '@page/short-links/states/short-links.data.state';
import { TPanelContentType } from '@page/short-links/types/short-links.types';
import { IShortLinksItem } from '@store/modules/short-links/interfaces/IShortLinks';
import { BehaviorSubject, filter, map, Observable, of, switchMap } from 'rxjs';

import { ShortLinkCreateComponent } from './components/short-link-create/short-link-create.component';
import { ShortLinksPageImports, ShortLinksPageProviders } from './imports';

@Component({
  selector: 'ng-short-links-page',
  templateUrl: './short-links-page.component.html',
  styleUrls: ['./short-links-page.component.scss'],
  imports: ShortLinksPageImports,
  providers: ShortLinksPageProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShortLinksPageComponent implements OnDestroy, IDeactivateComponent {
  private dataService: ShortLinksDataService = inject(ShortLinksDataService);
  private confirmService: ConfirmService = inject(ConfirmService);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

  private _selectedItem$: BehaviorSubject<IShortLinksItem> = new BehaviorSubject<IShortLinksItem>(
    null,
  );
  private _panelContentType$: BehaviorSubject<TPanelContentType> =
    new BehaviorSubject<TPanelContentType>(null);
  public selectedItem$: Observable<IShortLinksItem> = this._selectedItem$.asObservable();
  public panelContentType$: Observable<TPanelContentType> = this._panelContentType$.asObservable();

  public dataState: ShortLinksDataState = this.dataService.getFullState('state');
  public dataFlags: ShortLinksDataFlags = this.dataService.getFullState('flags');
  public details$: Observable<IShortLinksItem> = this.dataService.getStream('shortLinkDetails$');
  public modalHeading$: Observable<string> = this.getModalHeading();

  private readonly modal: Signal<ModalV2Component> = viewChild(ModalV2Component);
  private readonly ngShortLinkCreateComponent: Signal<ShortLinkCreateComponent> =
    viewChild(ShortLinkCreateComponent);
  private deactivateRef$: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });

  @Bind()
  public openPanel(type: TPanelContentType): void {
    if (this._panelContentType$.value !== type) {
      this._panelContentType$.next(type);
    }

    this.modal().open();
  }

  @Bind()
  public closeModal(): void {
    if (this.isDisabledDeactivate) {
      this.confirmClose();
    } else {
      this.closeModalAndResetContentType();
    }

    this._selectedItem$.next(null);
  }

  @Bind()
  public showDetails(item: IShortLinksItem): void {
    if (this.isDisabledDeactivate) {
      this.confirmCloseAndOpenDetails(item);
    } else {
      this._selectedItem$.next(item);
      this.openPanel('details');
    }
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$()
      ?.canDeactivate()
      .then(response => {
        if (response) {
          this.closeModalAndResetContentType();
        }

        return response;
      });
  }

  public get isEmptyListShown(): boolean {
    return !this.dataFlags.isLinksLoading && this.dataState.totalItems < 1;
  }

  public get isDisabledDeactivate(): boolean {
    const isModalOpen: boolean = this.modal()?.isOpen();
    const isCreateMode: boolean = isModalOpen && this._panelContentType$.value === 'create';
    const isFormDirty: boolean = this.ngShortLinkCreateComponent()?.isFormDirty;

    return isCreateMode && isFormDirty;
  }

  private async confirmClose(): Promise<void> {
    const confirmed: boolean = await this.confirmService.confirm();

    if (confirmed) {
      this.closeModalAndResetContentType();
      this.cdr.markForCheck();
    }
  }

  private getModalHeading(): Observable<string> {
    return this.panelContentType$.pipe(
      filter(Boolean),
      switchMap(type => {
        if (type === 'create') {
          return of('New payment link');
        }

        return this.details$.pipe(map(details => (details ? details.name : '')));
      }),
    );
  }

  private async confirmCloseAndOpenDetails(item: IShortLinksItem): Promise<void> {
    const confirmed: boolean = await this.confirmService.confirm();

    if (confirmed) {
      this._selectedItem$.next(item);
      this.openPanel('details');
      this.cdr.markForCheck();
    }
  }

  private closeModalAndResetContentType(): void {
    this.modal().close();
    this._panelContentType$.next(null);
  }
}
