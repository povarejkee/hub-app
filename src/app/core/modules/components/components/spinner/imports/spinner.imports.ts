import { Type } from '@angular/core';
import { MatLegacyProgressSpinnerModule as MatProgressSpinnerModule } from '@angular/material/legacy-progress-spinner';
import { TypeParser } from '@noda-lib/utils/pipes';

export const SpinnerImports: Type<unknown>[] = [TypeParser, MatProgressSpinnerModule];
