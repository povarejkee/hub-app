import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

import { IFileUploadPayload } from '../../interfaces/IFileUploadPayload';
import { DownloadFileComponentImports } from './imports';

@Component({
  selector: 'ng-download-file',
  templateUrl: './download-file.component.html',
  styleUrls: ['./download-file.component.scss'],
  imports: DownloadFileComponentImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadFileComponent {
  protected readonly payloadData: InputSignal<IFileUploadPayload> = input.required();
  protected readonly locator: InputSignal<string> = input.required();
}
