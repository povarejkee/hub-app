import { randomid } from '@noda-lib/utils/handlers';
import { IOption, OptionParams } from '@core/interfaces/IOption';

export class ListOption<
  T extends Array<keyof OptionParams> = [],
  V extends object = object,
  ID = unknown
> implements IOption<T, V>
{
  public id: ID = randomid() as unknown as ID;

  constructor(public params?: IOption<T, V>['params']) {}

  public setID(id: ID): ListOption<T, V> {
    this.id = id;

    return this;
  }
}
