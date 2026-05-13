import { inject, Pipe, PipeTransform } from '@angular/core';
import { IConfig } from '@env';
import { joinUrl } from '@noda-lib/utils/handlers';
import { InitializeState } from '@noda-lib/utils/initializer';

@Pipe({
  standalone: true,
  name: 'assetsImg',
})
export class AssetsImgUrlPipe implements PipeTransform {
  private initializeStateConfig: IConfig = inject(InitializeState).config();

  transform(value: string): string {
    return joinUrl([this.initializeStateConfig.APP_IMG, value]);
  }
}
