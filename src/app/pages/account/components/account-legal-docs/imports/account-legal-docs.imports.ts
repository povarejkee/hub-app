import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { IconBtnComponent } from '@core/modules/components/components/icon-btn/icon-btn.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { StatusComponent } from '@core/modules/components/components/status/status.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { CommentsModalComponent } from '@core/ui/comments/components/comments-modal/comments-modal.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import {
  ConditionPipe,
  DefaultValuePipe,
  EqualPipe,
  ExistPipe,
  NotEqualPipe,
} from '@noda-lib/utils/pipes';

import { AccountLegalDocsAddComponent } from '../../account-legal-docs-add/account-legal-docs-add.component';

export const AccountLegalDocsImports: Type<unknown>[] = [
  CommentsModalComponent,
  AsyncPipe,
  ShadowComponent,
  AccountLegalDocsAddComponent,
  IconComponent,
  SpinnerComponent,
  ConditionPipe,
  UploadFileComponent,
  NotEqualPipe,
  EnumPipe,
  ExistPipe,
  IconBtnComponent,
  MatTooltipModule,
  EqualPipe,
  StatusComponent,
  DefaultValuePipe,
  TableComponent,
  ButtonComponent,
  NgTemplateOutlet,
  LoaderDirective,
];
