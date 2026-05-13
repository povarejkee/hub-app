import { NgTemplateOutlet } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { DownloadDirective } from '@core/ui/download/directives/download.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { IconComponent as AssetsIconComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe, EqualPipe, MapPipe, NotEqualPipe } from '@noda-lib/utils/pipes';
import { ReportsViewService } from '@page/reports/services/reports.view.service';

export const ReportsTableImports: Type<unknown>[] = [
  IconComponent,
  DownloadDirective,
  EnumPipe,
  EqualPipe,
  DefaultValuePipe,
  TableComponent,
  NgTemplateOutlet,
  MatButtonModule,
  MatTooltipModule,
  NotEqualPipe,
  MapPipe,
  AssetsIconComponent,
];

export const ReportsTableProviders: Provider[] = [ReportsViewService];
