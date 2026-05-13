import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { EqualPipe, MapPipe } from '@noda-lib/utils/pipes';
import { ThresholdCardComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/threshold-card/threshold-card.component';
import { ThresholdFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/threshold-form/threshold-form.component';
import { TuiButton } from '@taiga-ui/core';
import { TuiInputModule, TuiTextareaModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const CardPayinsSettlementFeesImports: Type<unknown>[] = [
  AssetsControlComponent,
  EqualPipe,
  IconComponent,
  MapPipe,
  ModalV2Component,
  ReactiveFormsModule,
  ThresholdCardComponent,
  ThresholdFormComponent,
  TuiButton,
  TuiInputModule,
  TuiTextareaModule,
  TuiTextfieldControllerModule,
];
