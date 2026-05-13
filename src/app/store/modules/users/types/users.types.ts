import { TEnumKeys } from '@noda-lib/utils/types';
import { EnUserRole } from '@store/modules/users/enums/users.enums';

export type TUserRole = TEnumKeys<typeof EnUserRole>;
