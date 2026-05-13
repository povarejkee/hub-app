export const ConfirmDB = {
  'default-loading-state': {
    primary: false,
    secondary: false,
  },
  'default-confirm-options': {
    title: 'Discard changes?',
    subtitle: 'If you close this page, your changes will be lost.',
    buttons: {
      primary: ['Discard'],
      secondary: ['Cancel'],
    },
    closable: true,
    isNegativeAction: true,
    loading: {
      primary: false,
      secondary: false,
    },
    size: 'm',
  },
  'default-confirm-options-v2': {
    title: 'Discard changes?',
    subtitle: 'Any unsaved changes will be lost',
    buttons: {
      primary: ['Discard'],
      secondary: ['Cancel'],
    },
    closable: true,
    isNegativeAction: true,
    loading: {
      primary: false,
      secondary: false,
    },
    size: 'm',
  },
} as const;
