import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { DocumentSignFormComponent } from '@core/ui/document-sign-form/components/document-sign-form.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { MapPipe } from '@noda-lib/utils/pipes';
import { AccountHeaderComponent } from '@page/account/components/account-header/components/account-header.component';

export const AccountAgreementImports: Type<unknown>[] = [
  UploadFileComponent,
  DocumentSignFormComponent,
  MapPipe,
  AccountHeaderComponent,
  AsyncPipe,
  LoaderDirective,
  EnumPipe,
];
