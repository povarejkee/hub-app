import { randomid } from '@noda-lib/utils/handlers';

export class SelectOption<T extends object = null> {
  public id: string = randomid();

  constructor(
    public title: string,
    public value: any,
    public params?: T,
  ) {}
}

export type TSelectOptionContext<T extends object = null> = ITemplateContext<SelectOption<T>>;
export type TSelectOptionWithDisabled = SelectOption<{ isDisabled: boolean }>;

interface ITemplateContext<T> {
  $implicit: T;
}
