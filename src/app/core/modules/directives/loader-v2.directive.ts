import { ComponentRef, Directive, input, InputSignal, OnInit } from '@angular/core';
import { OnChange } from '@noda-lib/utils/decorators';
import { FactoryResolveDirective } from '@noda-lib/utils/directives';
import { isJSType, isNullish } from '@noda-lib/utils/handlers';

import { LoaderComponent } from '../components/components/loader/loader.component';

@Directive({
  standalone: true,
  selector: '[ngLoader]',
})
export class LoaderV2Directive extends FactoryResolveDirective<LoaderComponent> implements OnInit {
  private $loaderComponent: ComponentRef<LoaderComponent>;

  /**
   * Data ot loading state
   * If a value is `null` or `undefined`, it is treated as loading
   */
  protected loadingData: InputSignal<boolean | unknown> = input(true, { alias: 'ngLoader' });

  @OnChange('loadingData')
  private onChangeLoadingState(data: boolean | unknown): void {
    const loading: boolean = isJSType(data, 'boolean') ? data : isNullish(data);

    loading ? this.showLoader() : this.showComponent();
  }

  ngOnInit(): void {
    this.showLoader();
  }

  private removeLoader(): void {
    this.$loaderComponent?.destroy();
    this.$loaderComponent = null;
    this.clearContainer();
  }

  private showLoader(): void {
    this.clearContainer();
    this.$loaderComponent = this.insertComponent(LoaderComponent);
  }

  private showComponent(): void {
    this.removeLoader();
    this.insertTemplate();
  }
}
