import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { ICardWhitelisting } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelisting.interface';

export const CardsWhitelistingDB = {
  table: {
    columns: [
      new TableColumn({
        columnDef: 'customerId',
        header: 'Customer ID',
        cell: (item: ICardWhitelisting) => item.customerId,
        filter: true,
        width: '230px',
        filterOption: new TableFilterOption('customerId', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'cardNumber',
        header: 'Card Number',
        cell: ({ cardNumber }: ICardWhitelisting) => {
          if (!cardNumber) {
            return '';
          }

          return `${cardNumber.slice(0, 4)} ${cardNumber.slice(4, 6)} ... ${cardNumber.slice(-4)}`;
        },
        filter: true,
        width: '230px',
        filterOption: new TableFilterOption('cardNumber', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'email',
        header: 'Email',
        cell: (item: ICardWhitelisting) => item.email,
        filter: true,
        width: '230px',
        filterOption: new TableFilterOption('email', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'actions',
        header: 'Actions',
        width: '110px',
        cell: (item: ICardWhitelisting) => item,
      }),
    ],
  },
};
