import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { TStatus } from '@core/types/state.types';
import { getDataFromDB } from '@noda-lib/utils/db';

import { ComponentsDB } from '../../db/components.db';
import { StatusCircleImports } from './imports/status-circle.imports';

@Component({
    selector: 'ng-status-circle',
    templateUrl: './status-circle.component.html',
    styleUrls: ['./status-circle.component.scss'],
    imports: StatusCircleImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusCircleComponent implements OnInit {
  public icons: Record<TStatus, string> = getDataFromDB(ComponentsDB, ['status-circle', 'icons']);

  @Input('status') public status: TStatus = 'default';
  @Input('customIcons') private customIcons: Partial<Record<TStatus, string>> = null;

  ngOnInit(): void {
    this.mergeCustomIcons();
  }

  private mergeCustomIcons(): void {
    Object.assign(this.icons, this.customIcons);
  }
}
