import { TC2BSettingsOption } from '../types/c2b.shared.types';

export class C2BSettingsOptionsPart {
  constructor(
    public title: string,
    public options: Array<TC2BSettingsOption[]>
  ) {}
}
