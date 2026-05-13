import { NgStyle, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';

export const PopupImports: Type<unknown>[] = [NgStyle, BooleanPipe, NgTemplateOutlet];
