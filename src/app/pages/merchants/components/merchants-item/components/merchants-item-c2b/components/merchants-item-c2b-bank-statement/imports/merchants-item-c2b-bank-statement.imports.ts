import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { FormCustomSelectComponent } from '@core/modules/form/components/form-custom-select/form-custom-select.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { CommentsModalComponent } from '@core/ui/comments/components/comments-modal/comments-modal.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { ConditionPipe } from '@noda-lib/utils/pipes';

import { MerchantsItemC2BBankStatementDeclineComponent } from '../../merchants-item-c2b-bank-statement-decline/merchants-item-c2b-bank-statement-decline.component';
import { MerchantsItemC2BBankStatementEditComponent } from '../../merchants-item-c2b-bank-statement-edit/merchants-item-c2b-bank-statement-edit.component';

export const MerchantsItemC2BBankStatementImports: Type<unknown>[] = [
  MerchantsItemC2BBankStatementEditComponent,
  MerchantsItemC2BBankStatementDeclineComponent,
  CommentsModalComponent,
  ShadowComponent,
  BooleanPipe,
  ConditionPipe,
  IconComponent,
  UploadFileComponent,
  EnumPipe,
  FormCustomSelectComponent,
  FormsModule,
];
