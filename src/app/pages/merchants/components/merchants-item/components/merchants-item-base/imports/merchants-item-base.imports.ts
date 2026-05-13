import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

export const MerchantsItemBaseImports: Type<unknown>[] = [
  NgTemplateOutlet,
  TableComponent,
  BooleanPipe,
  DefaultValuePipe,
  EnumPipe,
  UploadFileComponent,
  ButtonComponent,
];
