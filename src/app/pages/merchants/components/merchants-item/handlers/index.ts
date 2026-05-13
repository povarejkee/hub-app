import { ICompany, ICompanyDetails } from '@store/modules/account/interfaces/ICompany';

export function createCompanyCandidate(
  formValue: Partial<ICompanyDetails>,
  managerId: string,
): Partial<ICompany> {
  const companyDetails: Partial<ICompanyDetails> = {
    ...formValue,
    ...(managerId ? { managerId } : {}),
  };

  return { companyDetails };
}
