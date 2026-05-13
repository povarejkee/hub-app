import { Type } from '@angular/core';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { StatusComponent } from '@core/modules/components/components/status/status.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { CommentsModalComponent } from '@core/ui/comments/components/comments-modal/comments-modal.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { ConditionPipe, ExistPipe, NotEqualPipe } from '@noda-lib/utils/pipes';

export const AccountC2BBankStatementImports: Type<unknown>[] = [
  CommentsModalComponent,
  ShadowComponent,
  ConditionPipe,
  IconComponent,
  UploadFileComponent,
  EnumPipe,
  NotEqualPipe,
  ExistPipe,
  StatusComponent,
];
