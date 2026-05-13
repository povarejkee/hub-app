import { ElementRef } from '@angular/core';

export function getHintForTruncText(
  element: ElementRef<HTMLElement> | HTMLElement,
  text: string,
): string | null {
  const { scrollWidth, clientWidth, scrollHeight, clientHeight }: HTMLElement =
    element instanceof ElementRef ? element.nativeElement : element;

  const isTruncated: boolean = scrollWidth > clientWidth || scrollHeight > clientHeight;

  return isTruncated ? text : null;
}
