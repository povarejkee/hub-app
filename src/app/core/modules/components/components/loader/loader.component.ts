import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TSize } from '@core/types/state.types';

import { LoaderImports } from './imports/loader.imports';

@Component({
    selector: 'ng-loader',
    templateUrl: './loader.component.html',
    styleUrls: ['./loader.component.scss'],
    imports: LoaderImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoaderComponent {
  @Input('size')
  public size: Exclude<TSize, 'large'> = 'medium';
}
