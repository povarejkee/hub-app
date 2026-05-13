import {
  DestroyRef,
  Directive,
  inject,
  input,
  InputSignal,
  model,
  ModelSignal,
  OnInit,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Event, NavigationEnd, Router } from '@angular/router';
import { OnChange } from '@noda-lib/utils/decorators';
import { TStep } from '@store/modules/onboardingV2/types';
import { distinctUntilChanged, filter, map, tap } from 'rxjs/operators';

@Directive({
  selector: '[ngActiveStepSync]',
  standalone: true,
})
export class ActiveStepSyncDirective implements OnInit {
  private readonly router: Router = inject(Router);
  private destroyRef: DestroyRef = inject(DestroyRef);

  protected stepRoutes: InputSignal<string[]> = input.required();
  protected readonly steps: InputSignal<TStep[]> = input([]);
  protected activeTabIndex: ModelSignal<number> = model(0);

  @OnChange('steps')
  private onChangeSteps(steps: TStep[]): void {
    if (steps.length) this.setInitialIndex();
  }

  ngOnInit(): void {
    this.initNavigationSubscription();
  }

  private setInitialIndex(): void {
    this.activeTabIndex.set(this.getStepIndex(this.router.url));
  }

  private initNavigationSubscription(): void {
    this.router.events
      .pipe(
        filter((event: Event) => event instanceof NavigationEnd),
        map(() => this.router.url.split('?')[0]),
        distinctUntilChanged(),
        map((url: string): number => {
          return this.getStepIndex(url);
        }),
        tap((index: number) => {
          if (this.activeTabIndex() !== index) {
            this.activeTabIndex.set(index);
          }
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  private getStepIndex(url: string): number {
    const stepPathMatch: RegExpMatchArray = url.match(/\/onboarding\/([^/?#]+)/);
    const currentStep: string = stepPathMatch?.[1] ?? null;
    const index: number = this.stepRoutes().indexOf(currentStep);

    return index >= 0 ? index : 0;
  }
}
