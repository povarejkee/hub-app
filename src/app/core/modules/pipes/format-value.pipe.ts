import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: true,
  name: 'formatValue',
})
export class FormatValuePipe implements PipeTransform {
  transform(value: string, formatType: string): string {
    if (!value) return value;

    switch (formatType) {
      case 'iban':
        return value.replace(/(\S{4})(?=\S)/g, '$1 ');
      case 'link': {
        return `https://${value}`;
      }
      default: {
        return value;
      }
    }
  }
}
