export class C2BCurrencyFormsDataFlags {
  public isLoadingVerify: boolean = false;
  public isLoadingSave: boolean = false;

  public get isLoading(): boolean {
    const { isLoadingVerify, isLoadingSave } = this;

    return [isLoadingVerify, isLoadingSave].includes(true);
  }
}
