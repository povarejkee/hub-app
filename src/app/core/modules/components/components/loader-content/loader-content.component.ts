import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TLoaderContentMode } from '@core/ui/table/types/table.types';

import { LoaderContentImports } from './imports/loader-content.imports';

@Component({
    selector: 'ng-loader-content',
    templateUrl: './loader-content.component.html',
    styleUrls: ['./loader-content.component.scss'],
    imports: LoaderContentImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoaderContentComponent {
  @Input() public mode: TLoaderContentMode = 'standard';
  @Input() public diameter: number = 100;
}
