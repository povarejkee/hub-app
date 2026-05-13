import { Pipe, PipeTransform } from '@angular/core';
import { encryptKey } from '@core/api/handlers/api.handlers';

@Pipe({
  standalone: true,
  name: 'encrypt',
})
export class EncryptPipe implements PipeTransform {
  transform(
    value: string,
    isEncrypt: boolean = true,
    separator: string = '-',
    joinSeparator: string = separator,
  ): string {
    return isEncrypt ? encryptKey(value, separator, joinSeparator) : value;
  }
}
