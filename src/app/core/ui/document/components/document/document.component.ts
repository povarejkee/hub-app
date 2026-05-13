import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

import { IDocument } from '../../interfaces/IDocument';
import { DocumentImports } from './imports/document.imports';

@Component({
  selector: 'ng-document',
  templateUrl: './document.component.html',
  styleUrls: ['./document.component.scss'],
  imports: DocumentImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentComponent {
  protected document: InputSignal<IDocument> = input.required();
}
