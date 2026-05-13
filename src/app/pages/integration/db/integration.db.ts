export const IntegrationDB = {
  cards: {
    credentials: [
      {
        id: 'test',
        title: 'Test credentials',
        description:
          'Configure your Noda integration. Use the test API keys below to view test payment results in the Hub.',
        descriptionBold:
          "TIP: Use 'Bank Europa' to see a full payment process without a real bank.",
        keys: ['testApiKey', 'testSignKey'],
      },
      {
        id: 'live',
        title: 'Live credentials',
        description: 'After ensuring the tests work correctly, use the live API keys below.',
        descriptionBold: '⚠️ Do not share this key with unauthorized persons.',
        keys: ['apiKey', 'signKey'],
      },
    ],
    documents: [
      {
        title: 'Developer documentation ',
        description:
          'Here, you will find everything you need to integrate the Noda payment button into your website.',
        link: 'https://noda.live/docs',
      },
      {
        title: 'OpenBanking Payment API',
        description:
          'Server to server integration allows you to fully control payment flow on your back-end site.',
        link: 'https://docs.noda.live/reference/create-a-payment',
      },
      {
        title: 'Contact support',
        description: 'We are here for you.',
        contacts: [
          {
            icon: 'telegram',
            name: 'Telegram',
            title: '@noda_tech',
            link: 'https://t.me/noda_tech',
          },
          {
            icon: 'whatsapp',
            name: 'Whatsapp',
            title: '37120876008',
            link: 'https://wa.me/37120876008',
          },
          {
            icon: 'mail',
            name: 'Email',
            title: 'tech@noda.live',
            link: 'mailto:tech@noda.live ',
          },
          {
            icon: 'help',
            name: 'Helpdesk',
            title: 'support.noda.live',
            link: 'https://get.support.noda.live/servicedesk/customer/portals',
          },
        ],
      },
    ],
  },
} as const;
