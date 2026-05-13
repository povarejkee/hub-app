import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';

import { LogoImports } from './imports/logo.imports';

@Component({
    selector: 'ng-logo',
    templateUrl: './logo.component.html',
    imports: LogoImports,
    styleUrls: ['./logo.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LogoComponent {
  @Input() public url: string = null;
  @Input() public theme: 'purple' | 'white' = 'white';

  constructor(private router: Router) {}

  public navigate(): void {
    this.router.navigateByUrl(this.url);
  }
}
