export interface IDocument {
  description: string;
  title: string;
  contacts?: TContacts[];
  link?: string;
}

type TContacts = {
  icon: string;
  link: string;
  name: string;
  title: string;
};
