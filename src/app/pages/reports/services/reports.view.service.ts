import { Injectable } from '@angular/core';
import { ExtendsFactory } from '@noda-lib/utils/managers';
import { State } from '@noda-lib/utils/managers';
import { ReportsDB } from '../db/reports.db';

@Injectable()
export class ReportsViewService extends ExtendsFactory(
  State({ db: ReportsDB })
) {}
