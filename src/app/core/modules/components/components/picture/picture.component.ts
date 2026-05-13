import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { PictureImports } from './imports/picture.imports';

@Component({
    selector: 'ng-picture',
    templateUrl: './picture.component.html',
    styleUrls: ['./picture.component.scss'],
    imports: PictureImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PictureComponent {
  @Input('url') public url: string = null;
  @Input('from') public from: 'any' | 'assets' = 'assets';
  @Input('fit') public fit: 'contain' | 'cover' = 'cover';
  @Input('upload') public upload: boolean = false;
  @Input('alt') public alt: string = 'picture';
}
