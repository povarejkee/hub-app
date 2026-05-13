import { formatDate } from '@angular/common';
import { EnApp } from '@core/enums/app.enum';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TableColumnV2 } from '@core/ui/table-v2/classes/TableColumnV2';

export const OnboardingV2DB = {
  control: {
    asyncValidationProperties: [
      'details.legalName',
      'details.countryOfIncorporation',
      'details.registrationNumber',
      'details.dateOfIncorporation',
      'details.fullRegisteredBusinessAddress',
      'roles.ownershipPercentage',
      'details.fullName',
      'details.citizenshipCountry',
      'details.dateOfBirth',
      'details.fullResidentialAddress',
      'documents.uboProofOfIdentity',
      'documents.uboProofOfResidence',
      'documents.uboSourceOfWealth',
      'documents.directorOrAuthSignProofOfIdentity',
      'documents.directorOrAuthSignProofOfResidence',
    ],
    uboName: {
      Person: 'Ultimate beneficial owner (UBO)',
      Company: 'Shareholder',
    },
    checkboxes: {
      company: [
        { label: 'Shareholder', controlName: 'isShareholderRole' },
        { label: 'Director', controlName: 'isDirectorRole' },
      ],
      person: [
        { label: 'Ultimate beneficial owner (UBO)', controlName: 'isUboRole' },
        { label: 'Director', controlName: 'isDirectorRole' },
        { label: 'Authorised signatory', controlName: 'isAuthorizedSignatoryRole' },
      ],
    },
    formHeaders: {
      Person: 'Individual information',
      Company: 'Company information',
    },
    listIcons: {
      Person: 'profile',
      Company: 'home',
    },
    notifications: {
      hasNoPersonTypeControlEntity:
        'Add at least one natural person director and one natural person business owner.',
      hasNoPersonDirectorControlEntity: 'Add at least one natural person director.',
      hasNoPersonUboControlEntity: 'Add at least one natural person business owner.',
    },
  },
  documentConditions: {
    proofOfIdentity: ['UboProofOfIdentity', 'DirectorOrAuthSignProofOfIdentity'],
    proofOfResidence: ['UboProofOfResidence', 'DirectorOrAuthSignProofOfResidence'],
    sourceOfWealth: ['UboSourceOfWealth'],
  },
  application: {
    asyncValidationProperties: [
      'contactInformation.telegram',
      'contactInformation.contactName',
      'contactInformation.phoneDetails.phoneNumber',
      'companyDetails.legalName',
      'companyDetails.typeOfBusiness',
      'companyDetails.countryOfIncorporation',
      'companyDetails.registrationNumber',
      'companyDetails.incorporationDate',
      'companyDetails.fullRegisteredBusinessAddress',
      'companyDetails.fullPhysicalAddress',
      'businessActivities.businessModel',
      'businessActivities.expectedMonthlyTurnover',
      'businessActivities.averageTransactionValue',
      'businessActivities.highestTransaction',
      'businessActivities.industryType',
      'businessActivities.licenseNumber',
      'businessActivities.licensingCountry',
      'businessActivities.previousYearActualTurnover',
      'companyDetails.legalName',
      'companyDetails.countryOfIncorporation',
      'companyDetails.registrationNumber',
      'companyDetails.incorporationDate',
      'companyDetails.fullRegisteredBusinessAddress',
      'companyDetails.fullPhysicalAddress',
    ],
    defaultCountry: {
      countryCode: 'GB',
      phoneNumber: '',
    },
  },
  websites: {
    table: {
      columns: [
        new TableColumnV2({
          prop: 'url',
          name: 'URL',
          cell: ({ url }: IWebsite) => url,
          minWidth: 322,
          maxWidth: 321,
        }),
        new TableColumnV2({
          prop: 'createdAt',
          name: 'Date added',
          cell: ({ createdAt }: IWebsite) => formatDate(createdAt, 'dd-MM-yyyy', EnApp.DATE_LOCALE),
          minWidth: 175,
          maxWidth: 175,
          sort: true,
        }),
        new TableColumnV2({
          prop: 'systemId',
          name: 'Shop ID',
          cell: ({ id }: IWebsite) => id,
          copy: true,
          minWidth: 336,
          maxWidth: 336,
          hint: 'Pass this value in the shopId field when making API calls',
        }),
        new TableColumnV2({
          prop: 'status',
          name: '',
          cell: ({ status }: IWebsite) => status,
          width: 175,
        }),
        new TableColumnV2({
          prop: 'actions',
          name: '',
          minWidth: 40,
          maxWidth: 40,
        }),
      ],
      emptyMessage: {
        icon: 'language-2',
        message: 'No websites added',
      },
      header: 'Your websites',
    },
  },
  closeConfirmOptions: {
    title: 'Discard changes?',
    subtitle: 'Any unsaved changes will be lost',
    buttons: {
      primary: ['Discard'],
      secondary: ['Cancel'],
    },
    closable: true,
    isNegativeAction: true,
    loading: {
      primary: false,
      secondary: false,
    },
    size: 'm',
  },
  removeControlConfirmOptions: {
    subtitle: '',
    closable: true,
    buttons: {
      primary: ['Remove', 'delete'],
      secondary: ['Cancel'],
    },
    size: 'l',
  },
  proceedWithoutChangesConfirmOptions: {
    title: 'Proceed without changes?',
    subtitle: 'Any unsaved changes will be lost',
    buttons: {
      primary: ['Proceed'],
      secondary: ['Cancel'],
    },
    closable: true,
    isNegativeAction: true,
    loading: {
      primary: false,
      secondary: false,
    },
    size: 'm',
  },
  stepperTabUrls: [
    'application',
    'control',
    'websites',
    'final-review',
  ],
} as const;
