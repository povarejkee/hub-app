import { Provider } from '@angular/core';
import { WelcomeDataService } from '@page/welcome/services/welcome.data.service';
import { WelcomeViewService } from '@page/welcome/services/welcome.view.service';

export const WelcomePageProviders: Provider[] = [WelcomeDataService, WelcomeViewService];
