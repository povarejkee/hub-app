import {
  Directive,
  ElementRef,
  inject,
  input,
  InputSignal,
  OnDestroy,
  OnInit,
  output,
  OutputEmitterRef,
} from '@angular/core';

@Directive({
  standalone: true,
  selector: '[ngInfiniteScroll]',
})
export class InfiniteScrollDirective implements OnInit, OnDestroy {
  private el: ElementRef<HTMLElement> = inject(ElementRef);

  private intersectionObserver: IntersectionObserver;
  private mutationObserver: MutationObserver;

  protected selectorToObserve: InputSignal<string> = input.required<string>();
  protected isInfiniteScrollOn: InputSignal<boolean> = input<boolean>(false);
  protected threshold: InputSignal<number[] | number> = input<number[] | number>(0);
  protected rootMargin: InputSignal<string> = input<string>();
  protected root: InputSignal<HTMLElement> = input<HTMLElement>();

  protected scrollToSelector: OutputEmitterRef<boolean> = output<boolean>();

  ngOnInit(): void {
    if (this.isInfiniteScrollOn()) {
      this.initMutationObserver();
    }
  }

  ngOnDestroy(): void {
    this.disconnectObservers();
  }

  private initMutationObserver(): void {
    this.mutationObserver = new MutationObserver(() => {
      const targetElement: HTMLElement = this.el.nativeElement.querySelector(
        this.selectorToObserve(),
      );

      if (targetElement) {
        this.initIntersectionObserver();
      }
    });

    this.mutationObserver.observe(this.el.nativeElement, {
      childList: true,
      subtree: true,
    });
  }

  private initIntersectionObserver(): void {
    this.intersectionObserver = new IntersectionObserver(
      ([entry]): void => {
        if (entry.isIntersecting) {
          this.intersectionObserver.unobserve(entry.target);
          this.scrollToSelector.emit(true);
        }
      },
      {
        root: this.root(),
        threshold: this.threshold(),
        rootMargin: this.rootMargin(),
      },
    );

    const lastRow: HTMLElement = this.el.nativeElement.querySelector(
      `${this.selectorToObserve()}:last-child`,
    );

    if (lastRow) this.intersectionObserver.observe(lastRow);
  }

  public disconnectObservers(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = undefined;
    }

    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
      this.mutationObserver = undefined;
    }
  }
}
