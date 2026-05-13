import { Attribute, ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TContactIcon } from '@core/modules/components/components/contact-button/contact-icon.type';

import { ContactButtonImports } from './imports/contact-button.imports';

@Component({
    selector: 'ng-contact-button',
    templateUrl: './contact-button.component.html',
    imports: ContactButtonImports,
    styleUrls: ['./contact-button.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactButtonComponent {
  @Input() public text: string[] = ['text', 'bold'];

  constructor(
    @Attribute('icon') public icon: TContactIcon,
    @Attribute('href') public href: string,
  ) {}
}
