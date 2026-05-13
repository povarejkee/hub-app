import { Type } from '@angular/core';
import { StatusChipsComponent } from '@core/modules/components/components/status-chips/status-chips.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { MapPipe } from '@noda-lib/utils/pipes';

export const WelcomeHeaderImports: Type<unknown>[] = [EnumPipe, StatusChipsComponent, MapPipe];
