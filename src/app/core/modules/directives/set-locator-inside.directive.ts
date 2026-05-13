import { AfterViewInit, Directive, ElementRef, Input } from '@angular/core';
import { IDataLocator } from '@core/interfaces/IDataLocator';
import { nativeElement } from '@noda-lib/utils/handlers';

@Directive({
  standalone: true,
  selector: '[ngSetLocatorInside]',
})
export class SetLocatorInsideDirective implements AfterViewInit {
  @Input('ngSetLocatorInside') private options: IDataLocator;

  constructor(private $elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    this.setLocator();
  }

  private setLocator(): void {
    const { selector, name }: IDataLocator = this.options;
    const $elementToSet: HTMLElement = nativeElement(this.$elementRef).querySelector(selector);

    $elementToSet.dataset.locator = name;
  }
}
