import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ng-download-button',
  templateUrl: './download-button.component.html',
  styleUrls: ['./download-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadButtonComponent {}
