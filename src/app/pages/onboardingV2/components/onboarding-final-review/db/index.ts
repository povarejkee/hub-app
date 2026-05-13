import { TableRow, TFlattenedOnboardingFinalReviewTransformed, TNotifications } from '../types';

export const FinalReviewDB = {
  sections: [
    {
      title: 'Contact information',
      sectionId: 'contactInformation',
      tableRows: [
        {
          name: 'Full name',
          rowId: 'contactName',
        },
        {
          name: 'Business email',
          rowId: 'email',
        },
        {
          name: 'Phone or WhatsApp number',
          rowId: 'phoneDetails',
          includesCountry: true,
        },
        {
          name: 'Telegram (optional)',
          rowId: 'telegram',
        },
        {
          name: 'Skype (optional)',
          rowId: 'skype',
        },
      ] as TableRow[],
    },
    {
      title: 'Company details',
      sectionId: 'companyDetails',
      tableRows: [
        {
          name: 'Company legal name',
          rowId: 'legalName',
        },
        {
          name: 'Type of business',
          rowId: 'typeOfBusiness',
        },
        {
          name: 'Country of incorporation',
          rowId: 'countryOfIncorporation',
          includesCountry: true,
        },
        {
          name: 'Company registration number',
          rowId: 'registrationNumber',
        },
        {
          name: 'Date of incorporation',
          rowId: 'incorporationDate',
          hasDate: true,
        },
        {
          name: 'Full registered business address',
          rowId: 'fullRegisteredBusinessAddress',
        },
        {
          name: 'Full physical address',
          rowId: 'fullPhysicalAddress',
        },
      ] as TableRow[],
    },
    {
      title: 'Business activities',
      sectionId: 'businessActivities',
      tableRows: [
        {
          name: 'Industry sector',
          rowId: 'industryType',
        },
        {
          name: 'License number',
          rowId: 'licenseNumber',
        },
        {
          name: 'Licensing country',
          rowId: 'licensingCountry',
          includesCountry: true,
        },
        {
          name: 'Business model',
          rowId: 'businessModel',
        },
        {
          name: 'Previous year actual turnover',
          rowId: 'previousYearActualTurnover',
          hasCurrency: true,
        },
        {
          name: 'Expected monthly turnover',
          rowId: 'expectedMonthlyTurnover',
          hasCurrency: true,
        },
        {
          name: 'Average transaction value',
          rowId: 'averageTransactionValue',
          hasCurrency: true,
        },
        {
          name: 'Max single transaction value',
          rowId: 'highestTransaction',
          hasCurrency: true,
        },
      ] as TableRow[],
    },
    {
      title: 'Directors and business owners',
      sectionId: 'directorsAndBusinessOwners',
    },
    {
      title: 'Websites',
      sectionId: 'websites',
    },
    {
      title: 'Review and confirm',
      sectionId: 'formControls',
      controls: [
        {
          controlName: 'isTrueInformation',
          controlDescription:
            'I confirm that <b>all the information provided in this application is true, accurate and complete</b> to the best of my knowledge.',
        },
        {
          controlName: 'isNotUnderSanctions',
          controlDescription:
            'I confirm that the <b>applicant is not subject to any political or economic sanctions</b> by OFAC, the UK, the UN, the EU or any EU Member State.',
        },
        {
          controlName: 'isAllowToStoreData',
          controlDescription:
            "I authorise Noda to <b>collect, store and process my business data according</b> to Noda's privacy policy and in compliance with applicable data protection regulations.",
        },
        {
          controlName: 'isNoUSAControl',
          controlDescription:
            'I confirm that <b>no USA residents have significant control over the company</b> being registered.',
        },
      ],
    },
  ],
  companyDetails: {
    tableRows: [
      {
        name: 'Role',
        rowId: 'role',
      },
      {
        name: 'Company legal name',
        rowId: 'legalName',
      },
      {
        name: 'Country of incorporation',
        rowId: 'countryOfIncorporation',
        includesCountry: true,
      },
      {
        name: 'Date of incorporation',
        rowId: 'dateOfIncorporation',
        hasDate: true,
      },
      {
        name: 'Company registration number',
        rowId: 'registrationNumber',
      },
      {
        name: 'Full registered business address',
        rowId: 'fullRegisteredBusinessAddress',
      },
    ] as TableRow[],
  },
  individualDetails: {
    tableRows: [
      {
        name: 'Role',
        rowId: 'role',
      },
      {
        name: 'Full name',
        rowId: 'fullName',
      },
      {
        name: 'Citizenship',
        rowId: 'citizenshipCountry',
        includesCountry: true,
      },
      {
        name: 'Date of birth',
        rowId: 'dateOfBirth',
        hasDate: true,
      },
      {
        name: 'Full residential address',
        rowId: 'fullResidentialAddress',
      },
      {
        name: 'Politically exposed person (PEP) or related to a&nbsp;PEP',
        rowId: 'isPoliticallyExposedPerson',
      },
    ] as TableRow[],
  },
  notifications: {
    inReview: {
      appearance: 'info',
      icon: 'hourglass.webp',
      title: 'Your application is being reviewed',
      description: "We'll email you the results, or you can return here to check status.",
    },
    actionNeeded: {
      appearance: 'warning',
      icon: 'warning.webp',
      title: "Business details don't match official records",
      description: '',
    },
    incompleteWarning: {
      appearance: 'warning',
      icon: 'warning.webp',
      title: 'Review your information and tick all boxes to continue',
      description: 'Missing or incorrect details will require follow-up from our team.',
    },
    notAllowedToSign: {
      appearance: 'warning',
      icon: 'warning.webp',
      title: 'Tick all boxes to continue.',
    },
  } as unknown as TNotifications,
  optionalFields: [
    'licenseNumber',
    'licensingCountry',
    'telegram',
    'skype',
  ] as Array<keyof TFlattenedOnboardingFinalReviewTransformed>,
} as const;
