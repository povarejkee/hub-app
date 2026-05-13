import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { CopyButtonComponent } from '@core/modules/components/components/copy-button/copy-button.component';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { BadgeComponent } from '@noda-lib/assets/components';
import { CopyDirective } from '@noda-lib/utils/directives';
import { DefaultValuePipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiLink } from '@taiga-ui/core';

export const ShortLinksTableImports: Type<unknown>[] = [
  BadgeComponent,
  MapPipe,
  MatTooltipModule,
  CopyDirective,
  DefaultValuePipe,
  ButtonComponent,
  TableComponent,
  NgTemplateOutlet,
  CopyButtonComponent,
  TuiLink,
];
