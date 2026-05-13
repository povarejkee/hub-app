import { Type } from '@angular/core';
import { DocumentComponent } from '@core/ui/document/components/document/document.component';
import { HelpfulTopicsComponent } from '@core/ui/helpful-topics/components/helpful-topics/helpful-topics.component';
import { IntegrationComponent } from '@core/ui/integration/components/integration/integration.component';

import { IntegrationCredentialsComponent } from '../../integration-credentials/integration-credentials.component';

export const IntegrationPageImports: Type<unknown>[] = [
  IntegrationComponent,
  HelpfulTopicsComponent,
  IntegrationCredentialsComponent,
  DocumentComponent,
];
