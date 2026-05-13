import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { transactionsChangesStatusMap } from '@page/transactions/db/transactions.db';

import { TimelineSectionStepImports } from './imports/timeline-section-step.imports';

@Component({
    selector: 'ng-timeline-section-step',
    templateUrl: './timeline-section-step.component.html',
    styleUrls: ['./timeline-section-step.component.scss'],
    imports: TimelineSectionStepImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TimelineSectionStepComponent {
  public transactionsChangesStatusMap: Map<string, string> = transactionsChangesStatusMap;

  @Input('statusStep') private statusStep: string;
  @Input('dateStep') public dateStep: string;
  @Input('error') public error: boolean;
  @Input('outside') public outside: boolean;
  @Input('last') public last: boolean;
  @Input('currentStep') public currentStep: boolean;

  public get status(): string {
    return this.transactionsChangesStatusMap.get(this.statusStep) || this.statusStep;
  }

  public get success(): boolean {
    return (this.last || this.outside) && !this.error && this.currentStep;
  }
}
