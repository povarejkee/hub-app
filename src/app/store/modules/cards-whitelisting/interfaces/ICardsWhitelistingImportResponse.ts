export interface ICardsWhitelistingImportResponse {
  id: string;
  parsingErrors: ICardsWhitelistingParsingError[];
  validRowsCount: number;
  totalRowsCount: number;
  parsingErrorsCount: number;
}

export interface ICardsWhitelistingParsingError {
  error: string;
  examples: string[];
  count: number;
}
