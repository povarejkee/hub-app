import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  inject,
  Renderer2,
} from '@angular/core';

@Directive({
  standalone: true,
  selector: '[ngBlockManualInput]',
})
export class BlockManualInputDirective implements AfterViewInit {
  private el: ElementRef = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);

  private inputElement: HTMLInputElement = null;

  @HostListener('keydown', ['$event'])
  @HostListener('paste', ['$event'])
  protected preventInput(event: Event): void {
    event.preventDefault();
  }

  ngAfterViewInit(): void {
    this.blockManualInputForField();
  }

  private blockManualInputForField(): void {
    this.inputElement =
      this.el.nativeElement instanceof HTMLInputElement
        ? this.el.nativeElement
        : this.el.nativeElement.querySelector('input');

    if (this.inputElement) {
      this.renderer.setStyle(this.inputElement, 'cursor', 'default');
      this.renderer.setStyle(this.inputElement, 'caret-color', 'transparent');
    }
  }
}
