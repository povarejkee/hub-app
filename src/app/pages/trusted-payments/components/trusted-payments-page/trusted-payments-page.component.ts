import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl } from '@angular/forms';
import { MatLegacySlideToggleChange as MatSlideToggleChange } from '@angular/material/legacy-slide-toggle';
import { Router } from '@angular/router';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { TrustedPaymentsFormComponent } from '@page/trusted-payments/components/trusted-payments-form/trusted-payments-form.component';
import { TrustedPaymentsDataService } from '@page/trusted-payments/services/trusted-payments.data.service';
import { TrustedPaymentsDataFlags } from '@page/trusted-payments/states/trusted-payments.data.flags';
import { ITrustedPayments } from '@store/modules/trusted-payments/interfaces/ITrustedPayments';
import { Observable } from 'rxjs';

import { TrustedPaymentsPageImports } from './imports/trusted-payments-page.imports';
import { TrustedPaymentsPageProviders } from './providers/trusted-payments-page.providers';

@UntilDestroy()
@Component({
    selector: 'ng-trusted-payments-page',
    templateUrl: './trusted-payments-page.component.html',
    styleUrls: ['./trusted-payments-page.component.scss'],
    imports: TrustedPaymentsPageImports,
    providers: TrustedPaymentsPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrustedPaymentsPageComponent
  implements OnInit, OnDestroy, OnInitActionsListener, IDeactivateComponent
{
  public trustedPayments$: Observable<ITrustedPayments> =
    this.dataService.getStream('trustedPayments$');

  public dataFlags: TrustedPaymentsDataFlags = this.dataService.getFullState('flags');

  public isEnabledControl: UntypedFormControl = new UntypedFormControl(null);

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  private deactivateRef$: DeactivateDirective;

  @ViewChild('trustedPaymentsFormRef')
  private trustedPaymentsFormRef$: TrustedPaymentsFormComponent;

  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    private dataService: TrustedPaymentsDataService,
  ) {}

  ngOnInit(): void {
    this.dataService.getTrustedPayments();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(({ type, payload }) => {
        switch (type) {
          case 'get-trusted-payments': {
            this.afterGetTrustedPayments(payload);
            break;
          }

          case 'save-trusted-payments': {
            this.afterSaveTrustedPayments();
            break;
          }
        }
      });
  }

  private afterGetTrustedPayments(payload: ITrustedPayments): void {
    const { isEnabled }: ITrustedPayments = payload;

    this.isEnabledControl.patchValue(isEnabled);
  }

  private afterSaveTrustedPayments(): void {
    this.isEnabledControl.markAsPristine();
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  public get disabledDeactivate(): boolean {
    const condition: boolean =
      !this.isEnabledControl.pristine || this.trustedPaymentsFormRef$?.disabledDeactivate;

    return condition;
  }

  public toggleTrustedPayments(event: MatSlideToggleChange): void {
    const trustedPaymentsValue: ITrustedPayments =
      this.dataService.getStreamValue('trustedPayments$');

    const updTrustedPayments: ITrustedPayments = {
      ...trustedPaymentsValue,
      isEnabled: event.checked,
    };

    this.dataService.emitToStream('trustedPayments$', updTrustedPayments);

    if (!event.checked) {
      this.dataService.saveTrustedPayments(updTrustedPayments);
    }
  }

  public toWelcomeScreen(): void {
    this.router.navigate(['/']);
  }
}
