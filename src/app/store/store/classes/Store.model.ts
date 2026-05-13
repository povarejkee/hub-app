import { IComment } from '@page/account/types/account.types';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { ICompany } from '@store/modules/account/interfaces/ICompany';
import { IDocumentsMaf } from '@store/modules/documents/interfaces/IDocumentsMaf';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { ILocation } from '@store/modules/locations/interfaces/ILocation';
import { IUserLocation } from '@store/modules/locations/interfaces/IUserLocation';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { ICallingCode } from '@store/modules/users/interfaces/ICallingCode';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { TCurrency } from '@store/types/store.types';

export class RootStore {
  // *api/users
  public user: IUser = null;
  public callingCodes: ICallingCode[] = null;
  // *api/users

  // *api/locations
  public userLocation: IUserLocation = null;
  public countries: ICountry[] = null;
  public countriesNew: ICountryV2[] = null;
  // *api/locations

  // *api/account
  public locations: ILocation[] = null;
  public accountMerchant: IMerchant = null;
  // *api/account

  // *api/merchants
  public merchant: IMerchant = null;
  public merchantCompany: ICompany = null;
  // *api/merchants

  // *api/documents
  public maf: IDocumentsMaf = null;
  // *api/documents

  // *api/documents
  // *api/merchants
  public comments: IComment[] = null;
  // *api/documents
  // *api/merchants

  // *api/contract/integrators
  public integrators: string[] = null;
  // *api/contract/integrators

  // *api/v1/onboarding
  public welcomeSteps: IWelcomeStep[] = null;
  // *api/v1/onboarding

  // *api/transactions/amount
  public accountCurrency: TCurrency = null;
  // *api/transactions/amount

  // *api/account/company
  public company: ICompany = null;
  // *api/account/company
}
