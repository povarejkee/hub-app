export const SiteDetailsDb = {
  'site-details': [
    {
      label: 'URL',
      value: 'url',
      type: 'link',
    },
    {
      label: 'Shop ID',
      value: 'id',
      type: 'id',
    },
    {
      label: 'Added on',
      value: 'createdAt',
      type: 'date',
    },
    {
      label: 'Status',
      value: 'status',
      type: 'status',
    },
  ],
  statuses: [
    'Approved',
    'InReview',
    'Rejected',
    // 'ActionNeeded',
  ],
} as const;
