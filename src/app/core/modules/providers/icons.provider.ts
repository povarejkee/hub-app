import { FactoryProvider, Provider } from '@angular/core';
import { UrlPipe } from '@core/modules/pipes/url.pipe';
import { TUI_ICON_RESOLVER } from '@taiga-ui/core';

function formatTuiIconName(name: string): string {
  return name?.replace('@tui.', '');
}

const iconsProvider: Provider = {
  provide: TUI_ICON_RESOLVER,
  useFactory: () => {
    const urlPipe: UrlPipe = new UrlPipe();

    return (name: string) =>
      name.startsWith('@tui.')
        ? urlPipe.transform(`icons/${formatTuiIconName(name)}.svg`, 'tui')
        : urlPipe.transform(`icons/${name}.svg`, 'assets');
  },
};

export const provideCustomIcons = (): FactoryProvider => iconsProvider;
