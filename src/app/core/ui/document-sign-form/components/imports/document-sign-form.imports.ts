import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { DownloadDirective } from '@core/ui/download/directives/download.directive';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { ExistPipe } from '@noda-lib/utils/pipes';

export const DocumentSignFormImports: Type<unknown>[] = [
  UploadFileComponent,
  DownloadDirective,
  ExistPipe,
  NgTemplateOutlet,
];
