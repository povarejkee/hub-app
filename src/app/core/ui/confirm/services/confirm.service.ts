import {
  ApplicationRef,
  ComponentRef,
  computed,
  createComponent,
  DOCUMENT,
  EnvironmentInjector,
  inject,
  Injectable,
  Injector,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { ConfirmComponent } from '@core/ui/confirm/components/confirm/confirm.component';
import { ConfirmDB } from '@core/ui/confirm/db/confirm.db';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { firstValueFrom, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConfirmService {
  private document: Document = inject(DOCUMENT);
  private injector: Injector = inject(Injector);
  private envInjector: EnvironmentInjector = inject(EnvironmentInjector);
  private appRef: ApplicationRef = inject(ApplicationRef);

  private componentRef: WritableSignal<ComponentRef<ConfirmComponent>> = signal(null);
  public confirm$: Subject<boolean> = new Subject();

  public isConfirmActive: Signal<boolean> = computed((): boolean => !!this.componentRef());

  public async confirm(options?: TConfirmOptions): Promise<boolean> {
    const defaultConfirmOptions: TConfirmOptions = getDataFromDB(ConfirmDB, [
      'default-confirm-options',
    ]);
    const mergedOptions: TConfirmOptions = { ...defaultConfirmOptions, ...options };

    const tuiRootElement: HTMLElement = this.document.querySelector('tui-root');

    if (tuiRootElement) {
      const ConfirmCompDomNode: HTMLElement = this.createCompAndGetDomNode(mergedOptions);
      tuiRootElement.appendChild(ConfirmCompDomNode);

      return firstValueFrom(this.confirm$.asObservable());
    }

    return Promise.resolve(false);
  }

  private createCompAndGetDomNode(mergedOptions: TConfirmOptions): HTMLElement {
    this.componentRef.set(
      createComponent(ConfirmComponent, {
        environmentInjector: this.envInjector,
        elementInjector: this.injector,
      }),
    );

    this.appRef.attachView(this.componentRef().hostView);
    this.componentRef().instance.options = mergedOptions;

    return this.componentRef().location.nativeElement;
  }

  public answer(result: boolean, isHidePopup: boolean = true): void {
    if (isHidePopup) {
      this.hidePopup();
    }

    this.confirm$.next(result);
  }

  public hidePopup(): void {
    this.componentRef()?.instance.isOpen.set(false);
  }

  public hideImmediately(): void {
    if (this.componentRef) {
      const ConfirmCompDomNode: HTMLElement = this.componentRef().location.nativeElement;
      ConfirmCompDomNode.remove();

      this.appRef.detachView(this.componentRef().hostView);
      this.componentRef().destroy();
      this.componentRef.set(null);
    }
  }
}
