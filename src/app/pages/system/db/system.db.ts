import { AlertModel } from '@core/modules/services/alert/classes/AlertModel';
import { EnReportNotification } from '@store/modules/reports/enums/reports.enums';

export const SystemDB = {
  notifications: {
    actions: [EnReportNotification.FAILED, EnReportNotification.COMPLETED],
    alerts: {
      report_failed: new AlertModel('Report cannot be generated', 'error'),
      report_completed: new AlertModel('Report was generated', 'success'),
    },
  },
  nav: {
    options: [
      {
        id: 'dashboard',
        params: {
          title: 'Dashboard',
          icon: 'home',
          url: '/',
        },
      },
      {
        id: 'integration',
        params: {
          title: 'Integration',
          icon: 'integration',
          url: '/integration',
        },
      },
      {
        id: 'onboarding',
        params: {
          title: 'Onboarding',
          icon: 'onboarding',
          url: '/onboarding',
        },
      },
      {
        id: 'myAccount',
        params: {
          title: 'My account',
          icon: 'my_account',
          url: '/account',
        },
      },
      {
        id: 'merchantsList',
        params: {
          title: 'Merchant list',
          icon: 'merchant_list',
          url: '/merchants-list',
        },
      },
      {
        id: 'transactions',
        params: {
          title: 'Transactions',
          icon: 'transactions',
          url: '/transactions',
        },
      },
      {
        id: 'payouts',
        params: {
          title: 'Payouts',
          icon: 'arrow_back',
          url: '/payouts',
        },
      },
      {
        id: 'reports',
        params: {
          title: 'Reports',
          icon: 'reports',
          url: '/reports',
        },
      },
      {
        id: 'myMerchants',
        params: {
          title: 'My merchants',
          icon: 'supervisor_account',
          url: '/my-merchants',
        },
      },
      {
        id: 'trustedPayments',
        params: {
          title: 'Trusted payments',
          icon: 'trusted',
          url: '/trusted-payments',
        },
      },
      {
        id: 'limits',
        params: {
          title: 'Limits',
          icon: 'limits',
          url: '/limits',
        },
      },
      {
        id: 'reconciliation',
        params: {
          title: 'Reconciliation',
          icon: 'reconciliation',
          url: '/reconciliation',
        },
      },
      {
        id: 'settlementMgmt',
        params: {
          title: 'Settlements mgmt',
          icon: 'settlements',
          url: '/settlement',
        },
      },
      {
        id: 'paymentLinks',
        params: {
          title: 'Payment links',
          icon: 'link',
          url: '/short-links',
        },
      },
      {
        id: 'settings',
        params: {
          title: 'Settings',
          icon: 'settings',
          url: '/settings',
        },
      },
      {
        id: 'dataEnrichment',
        params: {
          title: 'Data enrichment',
          icon: 'link',
          url: '/data-enrichment',
        },
      },
      // {
      //   id: 'cards-whitelisting',
      //   params: {
      //     title: 'Cards whitelisting',
      //     icon: 'list_alt',
      //     url: '/cards-whitelisting',
      //   },
      // },
    ],
    defaultIconType: 'outlined',
  },
} as const;
