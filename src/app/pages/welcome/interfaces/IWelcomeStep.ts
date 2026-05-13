import { EnWelcomeStepStatus, EnWelcomeStepValue } from '@page/welcome/enums/welcome.enums';

export interface IWelcomeStep {
  status: EnWelcomeStepStatus;
  description: string;
  name: string;
  value: EnWelcomeStepValue;
  ndaStatus?: EnWelcomeStepStatus;
  mafStatus?: EnWelcomeStepStatus;
}
