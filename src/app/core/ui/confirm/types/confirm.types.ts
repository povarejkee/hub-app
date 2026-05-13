export type TConfirmBtnType = 'primary' | 'secondary';
export type TConfirmSize = 'l' | 'm';

export type TConfirmOptions = {
  buttons?: {
    primary?: [string, string?]; // The second string is assets-icon name (optional)
    secondary?: [string, string?];
  };
  closable?: boolean;
  isNegativeAction?: boolean;
  loading?: TConfirmLoading;
  size?: TConfirmSize;
  subtitle?: string;
  title?: string;
};

export type TConfirmLoading = {
  primary?: boolean;
  secondary?: boolean;
};
