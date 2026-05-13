import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IConfig } from '@env';
import { InitializeState } from '@noda-lib/utils/initializer';
import { WINDOW } from '@noda-lib/utils/injection';

@Component({
  selector: 'ng-invite-link',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InviteLinkComponent implements OnInit {
  private window: Window = inject(WINDOW);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private initializeStateConfig: IConfig = inject(InitializeState).config();

  ngOnInit(): void {
    this.initRedirect();
  }

  private initRedirect(): void {
    const merchantId: string = this.route.snapshot.queryParamMap.get('merchantId');
    const redirectUrl: string = this.window.location.origin;

    const link: string = this.initializeStateConfig.APP_ALIAS_REG_LINK;

    const url: URL = new URL(link);

    url.searchParams.append('redirect_uri', redirectUrl);
    url.searchParams.append('merchantId', merchantId);

    this.window.location.href = url.toString();
  }
}
