import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { DisableForRolesDirective } from '@core/ui/roles/directives/disable-for-roles.directive';
import { ShowForRolesDirective } from '@core/ui/roles/directives/show-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

export const MerchantsItemAgreementTableImports: Type<unknown>[] = [
  ButtonComponent,
  UploadFileComponent,
  DisableForRolesDirective,
  EnumPipe,
  DefaultValuePipe,
  BooleanPipe,
  TableComponent,
  NgTemplateOutlet,
  ShowForRolesDirective,
];
