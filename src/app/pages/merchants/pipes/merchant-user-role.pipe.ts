import { Pipe, PipeTransform } from '@angular/core';
import { EnUserRole } from '@store/modules/users/enums/users.enums';

@Pipe({
  standalone: true,
  name: 'merchantUserRole',
})
export class MerchantUserRolePipe implements PipeTransform {
  transform(value: number): string {
    return EnUserRole[value];
  }
}
