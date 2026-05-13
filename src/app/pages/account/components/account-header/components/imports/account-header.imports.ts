import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { BadgeComponent } from '@noda-lib/assets/components';
import { ExistPipe } from '@noda-lib/utils/pipes';

export const AccountHeaderImports: Type<unknown>[] = [ExistPipe, BadgeComponent, EnumPipe];
