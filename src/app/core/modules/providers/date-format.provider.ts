import { Provider } from '@angular/core';
import { tuiDateFormatProvider } from '@taiga-ui/core';

export const DateFormatProviders: Provider[] = [
  tuiDateFormatProvider({ separator: '-' }),
];
