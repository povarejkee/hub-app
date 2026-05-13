import { IPage } from '../interfaces/IPage';
import { IPageV2 } from '../interfaces/IPageV2';

export class PageV2 implements IPageV2 {
  constructor(public pageNumber: number = 0) {}

  public nextPage(): void {
    this.pageNumber++;
  }

  public setPage(page: number): void {
    this.pageNumber = page;
  }

  public set(page: IPage): void {
    Object.assign(this, page);
  }

  public reset(): void {
    Object.assign(this, new PageV2());
  }
}
