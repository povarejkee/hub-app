export const ControlErrorMessagesDB = {
  'form-radio': {
    required: 'Please select option',
  },
  'threshold-control': {
    lowerThresholdGreater: 'Lower Threshold has to be less than Upper Threshold',
    upperThresholdLess: 'Upper Threshold has to be greater than Lower Threshold',
  },
  'reconciliation-noda-id': {
    noTransaction: 'No transaction found with this Noda ID.',
  },
  'reconciliation-merchant-id': {
    noMerchant: 'No merchant found with this Merchant ID.',
  },
  'settlement-refill-netting-merchant': {
    incorrectMerchant: 'Select a merchant from the search list',
  },
} as const;
