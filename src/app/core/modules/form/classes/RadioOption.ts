import { randomid } from '@noda-lib/utils/handlers';

export class RadioOption<
  V = any,
  P extends object & { description?: string; locator?: string } = any
> {
  public id: string = randomid();

  constructor(public label: string, public value: V, public params: P = null) {}

  setID(id: string): RadioOption {
    this.id = id;

    return this;
  }
}
