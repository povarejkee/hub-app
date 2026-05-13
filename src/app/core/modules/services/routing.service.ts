import { inject, Injectable, OnDestroy } from '@angular/core';
import { Event, NavigationEnd, Router } from '@angular/router';
import { Bind } from '@noda-lib/utils/decorators';
import { TWindowDocument, WINDOW } from '@noda-lib/utils/injection';
import { BehaviorSubject, filter, Observable, shareReplay, Subject, takeUntil, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RouterService implements OnDestroy {
  private window: TWindowDocument = inject(WINDOW);
  private router: Router = inject(Router);

  private lastPath: string = '';
  private destroy$: Subject<void> = new Subject<void>();
  public previousRoute$: BehaviorSubject<string> = new BehaviorSubject<string>(null);
  public currentRoute$: BehaviorSubject<string> = new BehaviorSubject<string>(null);

  constructor() {
    this.trackRouterEvents();
  }

  @Bind()
  private scrollTopOnPathChange(event: NavigationEnd): void {
    const prevPath: string = this.lastPath;
    const currPath: string = event.urlAfterRedirects.split('?')[0];

    const isPathChanged: boolean = prevPath && prevPath !== currPath;

    if (isPathChanged) {
      this.window.scrollTo(0, 0);
    }

    this.lastPath = currPath;
  }

  private trackRouterEvents(): void {
    this.router.events
      .pipe(
        filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd),
        tap(this.scrollTopOnPathChange),
        takeUntil(this.destroy$),
      )
      .subscribe(() => {
        this.previousRoute$.next(this.currentRoute$.value);
        this.currentRoute$.next(this.router.url);
      });
  }

  public getCurrentRoute(): Observable<string> {
    return this.currentRoute$.pipe(shareReplay(1));
  }

  public getPreviousRoute(): Observable<string> {
    return this.previousRoute$.pipe(shareReplay(1));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
