import { TStatus } from "@core/types/state.types";

export const ComponentsDB = {
  'status-circle': {
    icons: {
      success: 'check_circle',
      warning: 'remove_circle',
      error: 'cancel',
      default: 'stop_circle',
    } as Record<TStatus, string>,
  },
} as const;
