import { CdkPortal, DomPortalOutlet } from '@angular/cdk/portal';
import { DOCUMENT, inject, Injectable, Signal } from '@angular/core';
import { ModalState } from '@core/modules/components/components/modal-v2/state';
import { State, useState } from '@noda-lib/utils/state';

@Injectable()
export class ModalViewService {
  private document: Document = inject(DOCUMENT);

  protected modalState: State<ModalState> = useState(ModalState);

  private portalHost: DomPortalOutlet = null;
  private portalContent: CdkPortal;

  public isOpen: Signal<boolean> = this.modalState.isModalOpen;

  public init(portalContent: CdkPortal): void {
    this.portalContent = portalContent;
  }

  public open(): void {
    if (this.portalHost) {
      return;
    }

    this.createPortal();
    this.setIsOpen(true);
  }

  public close(): void {
    if (!this.portalHost) {
      return;
    }

    this.portalHost.detach();
    this.portalHost = null;
    this.setIsOpen(false);
  }

  private createPortal(): void {
    const tuiRootElement: HTMLElement = this.document.querySelector('tui-root');

    if (tuiRootElement) {
      this.portalHost = new DomPortalOutlet(tuiRootElement);
      this.portalHost.attach(this.portalContent);
    }
  }

  private setIsOpen(isOpen: boolean): void {
    this.modalState.state.patch({ isModalOpen: isOpen });
  }

  public destroy(): void {
    this.modalState.state.reset();
  }
}
