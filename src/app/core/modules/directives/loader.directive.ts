import { ComponentRef, Directive, Input, OnInit } from '@angular/core';
import { TSize } from '@core/types/state.types';
import { FactoryResolveDirective } from '@noda-lib/utils/directives';

import { LoaderComponent } from '../components/components/loader/loader.component';

type TAsyncContext<T = unknown> = {
  ngLoader: T;
};

@Directive({
  standalone: true,
  selector: '[ngLoader]',
  exportAs: 'loaderRef',
})
export class LoaderDirective extends FactoryResolveDirective<LoaderComponent> implements OnInit {
  private $loaderComponent: ComponentRef<LoaderComponent>;
  private asyncContext: TAsyncContext = { ngLoader: null };
  private isLoad: boolean = false;

  @Input()
  public set ngLoader(value: any) {
    if (value) {
      this.isLoad ? this.setContext(value) : this.showComponent(value);
    } else {
      this.showLoader();
    }
  }

  @Input()
  public set ngLoaderSize(size: Exclude<TSize, 'large'>) {
    if (this.$loaderComponent && size) {
      this.$loaderComponent.instance.size = size;
      this.$loaderComponent.changeDetectorRef.detectChanges();
    }
  }

  ngOnInit(): void {
    this.showLoader();
  }

  private removeLoader(): void {
    this.isLoad = true;
    this.$loaderComponent?.onDestroy((): void => {});
    this.$loaderComponent = null;
    this.clearContainer();
  }

  public showLoader(): void {
    this.clearContainer();
    this.$loaderComponent = this.insertComponent(LoaderComponent);
  }

  public showComponent(value: any): void {
    this.removeLoader();
    this.setContext(value);
    this.insertTemplate(this.asyncContext);
  }

  private setContext(context: any): void {
    this.asyncContext.ngLoader = context;
  }
}
