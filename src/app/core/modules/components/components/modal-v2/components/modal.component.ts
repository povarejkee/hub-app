import { CdkPortal } from '@angular/cdk/portal';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  Signal,
  viewChild,
} from '@angular/core';

import { ModalViewService } from '../services/modal.service';
import { TModalSize } from '../types/modal.types';
import { ModalV2Imports } from './imports/modal.imports';
import { ModalV2Providers } from './providers/modal.providers';

@Component({
  selector: 'ng-modal-v2',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ModalV2Imports,
  providers: ModalV2Providers,
})
export class ModalV2Component implements AfterViewInit {
  private viewService: ModalViewService = inject(ModalViewService);

  protected heading: InputSignal<string> = input.required();
  protected handleClose: InputSignal<() => void> = input.required();
  protected size: InputSignal<TModalSize> = input('m');
  protected isClosableByOutsideClick: InputSignal<boolean> = input(false);

  public isOpen: Signal<boolean> = this.viewService.isOpen;

  private portalContent: Signal<CdkPortal> = viewChild(CdkPortal);

  ngAfterViewInit(): void {
    this.viewService.init(this.portalContent());
  }

  public open(): void {
    this.viewService.open();
  }

  public close(): void {
    this.viewService.close();
  }
}
