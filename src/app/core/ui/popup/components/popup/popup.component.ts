import { ChangeDetectionStrategy, ChangeDetectorRef, Component, TemplateRef } from '@angular/core';
import { TOffestCoords } from '@core/types/view.types';
import { randomid, suffix } from '@noda-lib/utils/handlers';
import { ISimple } from '@noda-lib/utils/interfaces';
import { TSide } from '@noda-lib/utils/types';

import { PopupImports } from './imports/popup.imports';

@Component({
  selector: 'ng-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: PopupImports,
})
export class PopupComponent {
  public id: string = randomid();
  public templateOutlet: TemplateRef<any>;
  public templateContext: any;
  public isShow: boolean = false;
  public offset: TOffestCoords;
  public coords: DOMRect;
  public placement: TSide;

  constructor(private cdr: ChangeDetectorRef) {}

  public getStyles(): ISimple<string> {
    const { x, y } = this.offset;
    const { height, width, bottom, top, left, right } = this.coords;
    const widthCenter: number = left + width / 2;
    const heightCenter: number = top + height / 2;

    const translateX: string = `calc(-50% + ${x})`;
    const translateY: string = `calc(-50% + ${y})`;

    switch (this.placement) {
      case 'top': {
        const transform: string = `translate(${translateX}, calc(-100% + ${y}))`;

        return {
          left: suffix(widthCenter, 'px'),
          top: suffix(top, 'px'),
          transform,
        };
      }
      case 'bottom': {
        const transform: string = `translate(${translateX}, ${y})`;

        return {
          left: suffix(widthCenter, 'px'),
          top: suffix(bottom, 'px'),
          transform,
        };
      }
      case 'left': {
        const transform: string = `translate(calc(-100% + ${x}), ${translateY})`;

        return {
          left: suffix(left, 'px'),
          top: suffix(heightCenter, 'px'),
          transform,
        };
      }
      case 'right': {
        const transform: string = `translate(${x}, ${translateY})`;

        return {
          left: suffix(right, 'px'),
          top: suffix(heightCenter, 'px'),
          transform,
        };
      }
    }
  }

  public getShowState(): boolean {
    return this.isShow;
  }

  public setShowState(flag: boolean): void {
    this.isShow = flag;
  }

  public setCoords(coords: DOMRect): void {
    this.coords = coords;
  }

  public detect(): void {
    this.cdr.detectChanges();
  }
}
