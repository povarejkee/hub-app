export enum EnPayoutStatus {
  Processing = 1,
  Executing = 2,
  Done = 3,
  Failed = 4,
  Rejected = 5,
}

export enum EnPayoutMethod {
  Card = 1,
  Bank = 2,
}

export enum EnPayoutRejectReason {
  'Unknown reject reason' = 0, // неизвестная прична
  'Card payouts not supported yet' = 1, // карточные платежи не поддерживаются
  'Not enough balance' = 2, // недостаточно баланса в ноде
  'Rejected by bank' = 3, // отклонено каналом
  'Merchant is not in the list' = 4, // мерчанту запрещено юзать этот канал
  'Not supported currency' = 5, // не поддерживается валюта
  'Invalid iban' = 6, // невалидный ибан
  'Unable to determine country' = 7, // невозможно определить страну
  'Country is not supported by channel' = 8, // страна не поддеживается каналом
  'No suitable channel found' = 9, // подходящий канал не найден
  'Forbidden remitter bank' = 10, // запрещенный банк
}
