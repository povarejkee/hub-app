export const FileDB = {
  errorMsgs: {
    minSize: 'Minimum file size: {{size}} Mb.',
    maxSize: 'Maximum file size: {{size}} Mb.',
    mime: 'Acceptable file formats: {{mime}}',
  },
  settings: {
    'document-file': {
      mime: [
        'image/jpeg',
        'image/png',
        'image/gif',
        'image/svg+xml',
        'application/pdf',
        'application/x-zip-compressed',
        'application/zip',
      ],
      size: {
        max: 200, // Mb
      },
      errorMessage: 'Max 200 MB file of pdf, jpg, png, gif, svg, zip formats',
    },
    'shop-logo': {
      mime: ['image/jpeg', 'image/png'],
      size: {
        max: 1, // Mb
      },
      errorMessage: 'Max 1 MB file of jpg, png formats',
    },
    'csv-file': {
      mime: ['text/csv'],
      size: {
        max: 50, // Mb,
      },
      errorMessage: 'Max 50 MB file of csv format',
    },
  },
} as const;
