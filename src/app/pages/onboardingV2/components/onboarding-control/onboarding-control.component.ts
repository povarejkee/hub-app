import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  Signal,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { convertToFormData } from '@core/modules/form/handlers/form.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { GetRequest } from '@noda-lib/utils/http';
import { TSignalState } from '@noda-lib/utils/managers';
import { StringLimitPipe } from '@noda-lib/utils/pipes';
import { StepperUtils } from '@page/onboardingV2/classes/StepperUtils';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { EnStepName } from '@page/onboardingV2/enums/onboarding.enum';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnBoardingV2ViewService } from '@page/onboardingV2/services/onboarding.view.service';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import {
  TControlEntityNotification,
  TControlFormValue,
  TOnboardingV2Actions,
  TOnboardingV2ActionsError,
} from '@page/onboardingV2/types';
import {
  IOnboarding,
  IOnboardingControlList,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { TControlType, TOnboardingControl, TStep } from '@store/modules/onboardingV2/types';
import { RootApiHub } from 'src/app/api';

import { OnboardingControlImports } from './imports';
import { OnboardingControlComponentProviders } from './providers';

@Component({
  selector: 'ng-onboarding-control',
  templateUrl: './onboarding-control.component.html',
  styleUrls: ['./onboarding-control.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingControlImports,
  providers: OnboardingControlComponentProviders,
})
export class OnboardingControlComponent implements OnInit {
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private dataService: OnBoardingV2DataService = inject(OnBoardingV2DataService);
  private router: Router = inject(Router);
  private stringLimitPipe: StringLimitPipe = inject(StringLimitPipe);
  private viewService: OnBoardingV2ViewService = inject(OnBoardingV2ViewService);
  private confirmService: ConfirmService = inject(ConfirmService);
  private readonly alerts: AlertService = inject(AlertService);
  private rootApiHub: RootApiHub = inject(RootApiHub);

  protected onboarding: GetRequest<IOnboarding> = this.rootApiHub.onboarding$;

  public readonly dataFlags: TSignalState<OnboardingV2DataFlags> =
    this.dataService.getFullSignalState('flags');

  protected readonly isFormChanged: Signal<boolean> = this.viewService.selectSignalState(
    'flags',
    'isFormChanged',
  );

  protected readonly formHeaders: Record<TControlType, string> = getDataFromDB(OnboardingV2DB, [
    'control',
    'formHeaders',
  ]);
  protected closeConfirmOptions: TConfirmOptions = getDataFromDB(OnboardingV2DB, [
    'closeConfirmOptions',
  ]);
  protected removeControlConfirmOptions: TConfirmOptions = getDataFromDB(OnboardingV2DB, [
    'removeControlConfirmOptions',
  ]);
  private notifications: TControlEntityNotification = getDataFromDB(OnboardingV2DB, [
    'control',
    'notifications',
  ]);

  protected dropdownOpen: WritableSignal<boolean> = signal(false);
  protected activeFormType: WritableSignal<TControlType> = signal(null);
  protected activeEntity: WritableSignal<TOnboardingControl> = signal(null);
  protected controlEntities: WritableSignal<TOnboardingControl[]> = signal(null);
  protected isLoadingState: Signal<boolean> = computed(
    () =>
      this.onboarding.loading() ||
      this.dataFlags.isDeletingControlData() ||
      this.dataFlags.isSendingControlEntity(),
  );
  protected allowNotificationDisplay: WritableSignal<boolean> = signal(false);

  protected controlEntitiesControl: FormControl = new FormControl([], Validators.required);

  private modal: Signal<ModalV2Component> = viewChild('modal', {
    read: ModalV2Component,
  });

  private isControlStepCompleted: Signal<boolean> = computed(() => {
    const controlStep: TStep = this.onboarding
      .value()
      .steps.find((step: TStep) => step.name === EnStepName.Control);

    return !StepperUtils.isStepIncomplete(controlStep);
  });

  protected notificationConfig: Signal<string | null> = computed(() => {
    if (!this.allowNotificationDisplay()) {
      return null;
    }

    const personEntities: TOnboardingControl[] = this.controlEntities().filter(
      entity => entity.type === 'Person',
    );

    const hasDirector: boolean = personEntities.some(entity => entity.roles?.isDirectorRole);
    const hasUbo: boolean = personEntities.some(entity => entity.roles?.isUboRole);

    switch (true) {
      case !hasDirector && !hasUbo && this.controlEntities()?.length > 0: {
        return this.notifications.hasNoPersonTypeControlEntity;
      }
      case hasUbo && !hasDirector: {
        return this.notifications.hasNoPersonDirectorControlEntity;
      }
      case hasDirector && !hasUbo: {
        return this.notifications.hasNoPersonUboControlEntity;
      }
      default: {
        return null;
      }
    }
  });

  @Bind()
  public openModal(): void {
    this.modal()?.open();
  }

  @Bind()
  public closeModal(): void {
    if (!this.isFormChanged()) {
      this.closeModalAndClean();

      return;
    }
    this.confirmClose();
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, payload }: TOnboardingV2Actions): void => {
        switch (type) {
          case 'get-control-list': {
            this.afterGetControlList(payload);
            break;
          }
          case 'create-control': {
            this.afterChangeControl(payload);
            break;
          }
          case 'update-control': {
            this.afterChangeControl(payload);
            break;
          }
          case 'delete-control': {
            this.afterChangeControl(payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, error }: TOnboardingV2ActionsError): void => {
        switch (type) {
          case 'error-get-control-list':
            this.afterGetControlListError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.dataService.getControlData();
  }

  private setControlEntitiesControlError(): void {
    this.controlEntitiesControl.setErrors({ required: true });
    this.controlEntitiesControl.markAsDirty();
    this.controlEntitiesControl.markAsTouched();
    this.controlEntitiesControl.updateValueAndValidity();
  }

  private resetControlEntitiesControlError(): void {
    if (this.controlEntities()?.length > 0) {
      this.controlEntitiesControl.setErrors(null);

      return;
    }

    this.allowNotificationDisplay.set(false);
  }

  private afterGetControlList(controls: TOnboardingControl[]): void {
    this.controlEntities.set(controls);

    this.resetControlEntitiesControlError();
  }

  private afterChangeControl({
    directorsAndBusinessOwners,
    onboardingInfo,
  }: IOnboardingControlList): void {
    this.controlEntities.set(directorsAndBusinessOwners);
    this.activeEntity.set(null);
    this.onboarding.value.set(onboardingInfo);

    this.resetControlEntitiesControlError();
    this.closeModalAndClean();
  }

  private afterGetControlListError(errors: HttpErrorResponse): void {}

  protected next(): void {
    if (this.isControlStepCompleted()) {
      this.navigateToNextStep();

      return;
    }

    if (this.controlEntities()?.length < 1) {
      this.setControlEntitiesControlError();

      return;
    }

    this.resetControlEntitiesControlError();
    this.allowNotificationDisplay.set(true);

    if (this.notificationConfig()) {
      return;
    }

    this.navigateToNextStep();
  }

  private navigateToNextStep(): void {
    this.router.navigate(['/onboarding/websites']);
  }

  protected onDropdownActiveZone(active: boolean): void {
    this.dropdownOpen.update(value => active && value);
  }

  protected onAddControlClick(): void {
    if (this.controlEntities()?.length === 5) {
      this.alerts.open('You can add up to 5 owners.', 'warning', { label: 'Owner limit reached' });

      return;
    }

    this.dropdownOpen.update(value => !value);
  }

  protected openNewControlForm(type: TControlType): void {
    this.dropdownOpen.set(false);
    this.activeEntity.set(null);
    this.activeFormType.set(type);
    this.openModal();
  }

  protected saveControlEntity(value: TControlFormValue): void {
    const isPerson: boolean = value.type === 'Person';

    const entityData: TOnboardingControl = this.activeEntity()?.id
      ? { id: this.activeEntity().id, ...value }
      : value;

    const entityPayload: FormData | TOnboardingControl = isPerson
      ? convertToFormData(entityData)
      : entityData;

    this.activeEntity()?.id
      ? this.dataService.updateControlEntity(entityPayload)
      : this.dataService.createControlEntity(entityPayload);
  }

  protected async deleteControlEntity({ id, type, details }: TOnboardingControl): Promise<void> {
    const controlName: string = 'fullName' in details ? details.fullName : details.legalName;
    const confirmTitle: string = `Remove ${this.stringLimitPipe.transform(controlName, 25)}?`;

    const isCanDelete: boolean = await this.confirmService.confirm({
      title: confirmTitle,
      ...this.removeControlConfirmOptions,
    });

    if (isCanDelete) {
      this.dataService.deleteControlEntity(id, type);
    }
  }

  protected editControlEntity({ id, type }: TOnboardingControl): void {
    if (this.activeEntity()?.id !== id) {
      const selectedControl: TOnboardingControl = this.controlEntities().find(
        (control: TOnboardingControl): boolean => control.id === id,
      );
      this.activeEntity.set(selectedControl);
    }
    this.activeFormType.set(type);
    this.openModal();
  }

  private closeModalAndClean(): void {
    this.modal().close();
    this.activeFormType.set(null);
  }

  private async confirmClose(): Promise<void> {
    const confirmed: boolean = await this.confirmService.confirm(this.closeConfirmOptions);

    if (confirmed) {
      this.closeModalAndClean();
    }
  }
}
