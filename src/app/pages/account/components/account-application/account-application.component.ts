import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  OnInit,
  Signal,
  signal,
  TemplateRef,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { IApplication } from '@core/interfaces/IApplication';
import { ITableConfig } from '@core/ui/table-v2/interfaces/ITableInfo';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { AccountDataService } from '@page/account/services/account.data.service';
import { TAccountAction } from '@page/account/types/account.types';

import { AccountApplicationDB } from './db';
import { AccountApplicationComponentImports } from './imports';

@UntilDestroy()
@Component({
  selector: 'ng-account-application',
  templateUrl: './account-application.component.html',
  styleUrls: ['./account-application.component.scss'],
  imports: AccountApplicationComponentImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountApplicationComponent implements OnInit {
  private readonly accountDataService: AccountDataService = inject(AccountDataService);
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

  protected readonly tableConfig: ITableConfig = getDataFromDB(AccountApplicationDB, [
    'table',
  ]);

  protected readonly application: WritableSignal<IApplication[]> = signal(null);
  protected readonly applicationItem: Signal<IApplication> = computed(() => {
    return this.application()?.[0];
  });

  private readonly defaultCellTpl: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private readonly statusCellTpl: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private readonly fileCellTpl: Signal<TemplateRef<any>> = viewChild('fileCellTpl');

  @Initialize()
  initActionsListener(): void {
    this.accountDataService
      .listenActions(['get-application'])
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountAction) => {
        switch (action.type) {
          case 'get-application':
            this.afterGetApplication(action.payload);
            break;
        }
        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.accountDataService.getApplication();
  }

  protected getCellTemplate(prop: string): TemplateRef<any> | null {
    switch (prop) {
      case 'status': {
        return this.statusCellTpl();
      }

      case 'file': {
        return this.fileCellTpl();
      }

      default: {
        return this.defaultCellTpl();
      }
    }
  }

  private afterGetApplication(application: IApplication[]): void {
    this.application.set(application);
  }
}
