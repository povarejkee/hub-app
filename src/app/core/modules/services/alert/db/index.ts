import { EnAlert } from '@core/modules/services/alert/enums';

export const AlertDB = {
  defaultOptions: {
    label: EnAlert.success,
    autoClose: 3000,
    appearance: 'success',
    closeable: true,
  },
} as const;
