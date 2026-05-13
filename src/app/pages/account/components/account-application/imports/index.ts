import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { DownloadFileComponent } from '@core/ui/file/components/download-file/download-file.component';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { BadgeComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe, ExistPipe } from '@noda-lib/utils/pipes';
import { TuiButton } from '@taiga-ui/core';

export const AccountApplicationComponentImports: Type<unknown>[] = [
  TableV2Component,
  BadgeComponent,
  EnumPipe,
  DefaultValuePipe,
  AsyncPipe,
  NgTemplateOutlet,
  DownloadFileComponent,
  TuiButton,
  ExistPipe,
];
