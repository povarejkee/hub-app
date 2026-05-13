export const IntegrationOuterDB = {
  documents: [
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
} as const;
