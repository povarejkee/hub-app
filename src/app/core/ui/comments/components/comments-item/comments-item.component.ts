import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IComment } from '@page/account/types/account.types';

import { CommentsItemImports } from './imports/comments-item.imports';

@Component({
    selector: 'ng-comments-item',
    templateUrl: './comments-item.component.html',
    styleUrls: ['./comments-item.component.scss'],
    imports: CommentsItemImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommentsItemComponent {
  @Input() public comment: IComment;
  @Input() public isLast: boolean;
}
