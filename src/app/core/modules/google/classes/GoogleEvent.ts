import { ISimple } from '@noda-lib/utils/interfaces';

import { GoogleEventParams } from '../types/google.types';

export class GoogleEvent {
  public event: string = 'nodalead_common';
  public category: string = '';
  public params: GoogleEventParams = {};
  public visitorType: string = 'high_value';
  public options: ISimple<string> = null;

  constructor(eventOptions: Partial<GoogleEvent>) {
    Object.assign(this, eventOptions);
  }

  public patchOptions(options: ISimple<string>): void {
    this.options = Object.assign({}, this.options, options);
  }
}
