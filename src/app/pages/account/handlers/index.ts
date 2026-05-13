import { ICompany, ICompanyDetails } from '@store/modules/account/interfaces/ICompany';

export function createCompanyCandidate(formValue: Partial<ICompanyDetails>): Partial<ICompany> {
  const companyDetails: Partial<ICompanyDetails> = {
    ...formValue,
  };

  return { companyDetails };
}
