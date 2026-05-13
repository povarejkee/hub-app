import { TableColumnV2 } from '@core/ui/table-v2/classes/TableColumnV2';
import { EnUserRole } from '@store/modules/users/enums/users.enums';

export function filterColumnsByRole(
  columns: TableColumnV2[],
  restrictedColumns: string[] | string,
  allowedRoles: EnUserRole | EnUserRole[],
  userRole: EnUserRole,
  isShowRestricted: boolean = false,
): TableColumnV2[] {
  return columns.filter(column => {
    const isRestrictedColumn: boolean = restrictedColumns.includes(column.prop);
    const isRoleAllowed: boolean = Array.isArray(allowedRoles)
      ? allowedRoles.includes(userRole)
      : allowedRoles === userRole;
    const isShowColumn: boolean =
      !isRestrictedColumn || (isRestrictedColumn && isRoleAllowed && isShowRestricted);

    return isShowColumn;
  });
}
