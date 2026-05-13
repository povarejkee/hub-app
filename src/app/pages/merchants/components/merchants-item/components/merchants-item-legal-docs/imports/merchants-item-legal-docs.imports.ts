import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { FormCustomSelectComponent } from '@core/modules/form/components/form-custom-select/form-custom-select.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { CommentsModalComponent } from '@core/ui/comments/components/comments-modal/comments-modal.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { HideForRolesDirective } from '@core/ui/roles/directives/hide-for-roles.directive';
import { ShowForRolesDirective } from '@core/ui/roles/directives/show-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ConditionPipe, DefaultValuePipe, EqualPipe, NotEqualPipe } from '@noda-lib/utils/pipes';
import { AccountLegalDocsComponent } from '@page/account/components/account-legal-docs/account-legal-docs.component';

import { MerchantsItemLegalDocsAddComponent } from '../../merchants-item-legal-docs-add/merchants-item-legal-docs-add.component';
import { MerchantsItemLegalDocsDeclineComponent } from '../../merchants-item-legal-docs-decline/merchants-item-legal-docs-decline.component';
import { MerchantsItemLegalDocsEditComponent } from '../../merchants-item-legal-docs-edit/merchants-item-legal-docs-edit.component';

export const MerchantsItemLegalDocsImports: Type<unknown>[] = [
  AccountLegalDocsComponent,
  CommentsModalComponent,
  MerchantsItemLegalDocsDeclineComponent,
  MerchantsItemLegalDocsEditComponent,
  AsyncPipe,
  MerchantsItemLegalDocsAddComponent,
  ShadowComponent,
  BooleanPipe,
  IconComponent,
  EnumPipe,
  NotEqualPipe,
  FormCustomSelectComponent,
  FormsModule,
  UploadFileComponent,
  ConditionPipe,
  EqualPipe,
  DefaultValuePipe,
  TableComponent,
  HideForRolesDirective,
  NgTemplateOutlet,
  ShowForRolesDirective,
];
