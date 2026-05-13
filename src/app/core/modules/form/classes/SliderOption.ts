import { randomid } from '@noda-lib/utils/handlers';

export class SliderOption<ID = unknown> {
  public id: ID = randomid() as unknown as ID;

  constructor(
    public value: any,
    public label: string | number,
    public params: TSliderOptionParams = null
  ) {}

  public setID(id: ID): this {
    this.id = id;

    return this;
  }
}

export type TSliderOptionParams = {
  trueValue?: any;
  falseValue?: any;
  bold?: boolean;
  disabled?: boolean;
  errors?: string[];
};
