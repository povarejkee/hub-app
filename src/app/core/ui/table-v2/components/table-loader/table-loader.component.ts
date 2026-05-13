import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

import { TTableLoaderMode } from '../../types/table-v2.types';
import { TableLoaderComponentImports } from './imports/table-loader.imports';

@Component({
    selector: 'ng-table-loader',
    templateUrl: './table-loader.component.html',
    styleUrls: ['./table-loader.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: TableLoaderComponentImports
})
export class TableLoaderComponent {
  protected mode: InputSignal<TTableLoaderMode> = input<TTableLoaderMode>('default');
}
