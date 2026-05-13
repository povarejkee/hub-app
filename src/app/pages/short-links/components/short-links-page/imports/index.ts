import { AsyncPipe } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { ShortLinksDataService } from '@page/short-links/services/short-links.data.service';
import { ShortLinksViewService } from '@page/short-links/services/short-links.view.service';

import { ShortLinkCreateComponent } from '../components/short-link-create/short-link-create.component';
import { ShortLinkDetailsComponent } from '../components/short-link-details/short-link-details.component';
import { ShortLinksTableComponent } from '../components/short-links-table/short-links-table.component';

export const ShortLinksPageImports: Type<unknown>[] = [
  AsyncPipe,
  ShortLinkDetailsComponent,
  ShortLinkCreateComponent,
  ModalV2Component,
  IconComponent,
  ShortLinksTableComponent,
  DeactivateDirective,
];

export const ShortLinksPageProviders: Provider[] = [
  ShortLinksDataService,
  ShortLinksViewService,
];
