import { TFormMode } from '@core/modules/form/types/form.types';
import { FileUpload } from '@core/ui/file/classes/FileUpload';

import { TAccountFileJSON } from '../types/account.types';

export class AccountViewState {
  public shopsFormMode: TFormMode = null;
  public documents: FileUpload<TAccountFileJSON>[] = [];
}
