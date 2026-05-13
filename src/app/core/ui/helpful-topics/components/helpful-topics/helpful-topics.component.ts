import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HelpfulTopicsImports } from '@core/ui/helpful-topics/components/helpful-topics/imports';
import { getDataFromDB } from '@noda-lib/utils/db';

import { HelpfulTopicsDB } from '../../db/helpful-topics.db';
import { IHelpfulTopicsListItem } from '../../interfaces/IHelpfulTopicsListItem';

@Component({
  selector: 'ng-helpful-topics',
  templateUrl: './helpful-topics.component.html',
  styleUrls: ['./helpful-topics.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: HelpfulTopicsImports,
})
export class HelpfulTopicsComponent {
  public readonly helpfulTopics: IHelpfulTopicsListItem[] = getDataFromDB(HelpfulTopicsDB, [
    'helpful-topics',
  ]);
}
