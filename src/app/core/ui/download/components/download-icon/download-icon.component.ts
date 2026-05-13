import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { DownloadIconImports } from './imports/download-icon.imports';

@Component({
  selector: 'ng-download-icon',
  templateUrl: './download-icon.component.html',
  styleUrls: ['./download-icon.component.scss'],
  imports: DownloadIconImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadIconComponent {
  @Input() public url: string;
  @Input() public disabled: boolean = false;
}
