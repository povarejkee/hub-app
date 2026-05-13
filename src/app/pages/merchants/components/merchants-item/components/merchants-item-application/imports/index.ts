import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { DownloadFileComponent } from '@core/ui/file/components/download-file/download-file.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { DisableForRolesDirective } from '@core/ui/roles/directives/disable-for-roles.directive';
import { ShowForRolesDirective } from '@core/ui/roles/directives/show-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe, ExistPipe } from '@noda-lib/utils/pipes';
import { TuiButton } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';

export const MerchantsItemApplicationImports: Type<unknown>[] = [
  ButtonComponent,
  UploadFileComponent,
  DisableForRolesDirective,
  EnumPipe,
  DefaultValuePipe,
  TableComponent,
  NgTemplateOutlet,
  ShowForRolesDirective,
  BadgeComponent,
  TableV2Component,
  DownloadFileComponent,
  TuiButton,
  TuiButtonLoading,
  IconComponent,
  ExistPipe,
];
