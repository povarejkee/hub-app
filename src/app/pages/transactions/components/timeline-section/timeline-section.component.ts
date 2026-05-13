import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { EnTransactionStatus } from '@page/transactions/enums/transactions.enums';
import {
  ITransactionStatus,
  ITransactionStatusChanges,
} from '@store/modules/transactions/interfaces/ITransactionStatuses';

import { TimelineSectionImports } from './imports/timeline-section.imports';

@Component({
  selector: 'ng-timeline-section',
  templateUrl: './timeline-section.component.html',
  styleUrls: ['./timeline-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: TimelineSectionImports,
})
export class TimelineSectionComponent implements OnInit {
  public currentStep: boolean;
  public pendingStep: boolean;
  public failed: boolean;
  public done: boolean;
  public open: boolean = false;
  public isVisibleList: boolean = false;

  @Input() public statusData: ITransactionStatus;
  @Input() private transactionStatus: string;
  @Input() public first: boolean;

  ngOnInit(): void {
    this.init();
  }

  private init(): void {
    this.currentStep = this.status === this.transactionStatus;
    this.pendingStep = !this.currentStep && this.statusData.statusChanges.length === 0;
    this.failed = this.transactionStatus === EnTransactionStatus.Failed && this.currentStep;
    this.done = this.transactionStatus === EnTransactionStatus.Done && this.currentStep;
    this.open = this.currentStep && this.statusData.statusChanges.length > 1;
  }

  public get status(): string {
    const nameStatus: string = EnTransactionStatus[+this.statusData.status];
    const completedStatus: string =
      this.transactionStatus === EnTransactionStatus.Failed
        ? EnTransactionStatus.Failed
        : EnTransactionStatus.Done;

    return nameStatus === EnTransactionStatus[EnTransactionStatus.Completed]
      ? completedStatus
      : nameStatus;
  }

  public get urlIcon(): string {
    let iconName: string = this.failed ? 'failed' : 'status';
    const progressStatusIcon: boolean =
      (this.currentStep || this.pendingStep) && !this.done && !this.failed;
    if (progressStatusIcon) {
      iconName = this.currentStep ? 'arrow_downward' : 'processing';
    }

    return `icons/${iconName}.svg`;
  }

  public get isVisibleArrow(): boolean {
    if (this.currentStep) {
      return this.statusData.statusChanges.length > 1;
    }

    return this.statusData.statusChanges.length > 0;
  }

  public get isVisiblePicture(): boolean {
    return this.open && this.currentStep && this.statusData.statusChanges.length > 0;
  }

  public get isVisibleOutsideSection(): boolean {
    return !this.open && this.currentStep && this.statusData.statusChanges.length > 0;
  }

  public get lastStepStatus(): ITransactionStatusChanges {
    return this.statusData.statusChanges.slice(-1)[0];
  }

  public get expandState(): string {
    return this.open ? 'expanded' : 'collapsed';
  }

  public openSteps(): void {
    const lastStepOneStatus = this.currentStep && this.statusData.statusChanges.length < 2;
    this.open = !lastStepOneStatus ? !this.open : false;
    if (this.open) {
      this.isVisibleList = this.open;
    }
  }

  public doneHandler(): void {
    this.isVisibleList = this.open;
  }
}
