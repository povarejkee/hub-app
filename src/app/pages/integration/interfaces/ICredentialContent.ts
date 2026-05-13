import { TKeyFields } from '../types/integration.types';

export interface ICredentialContent {
  description: string;
  descriptionBold: string;
  id: string;
  keys: TKeyFields[];
  title: string;
}
