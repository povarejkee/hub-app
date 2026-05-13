import { Provider } from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  Routes,
  withPreloading,
  withRouterConfig,
} from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';
import { DeactivateGuard } from '@core/ui/deactivate/guards/deactivate.guard';
import { provideApiHub } from '@noda-lib/utils/http';
import { integrationGuard } from '@page/integration/guards/integration.guard';
import { InviteLinkGuard } from '@page/invite-link/guards/integration.guard';
import { onboardingLoadingGuard } from '@page/onboardingV2/guards/onboarding-loading.guard';
import { stepStatusGuard } from '@page/onboardingV2/guards/steps.guard';
import { ShortLinksGuard } from '@page/short-links/guards/short-link.guard';
import { systemGuard } from '@page/system/guards/system.guard';

import { RootApiHub } from './api';

export const routes: Routes = [
  {
    path: '',
    providers: [provideApiHub(RootApiHub)],
    loadComponent: () =>
      import('@page/system/components/system-page/system-page.component').then(
        ({ SystemPageComponent }) => SystemPageComponent,
      ),
    canActivate: [integrationGuard],
    canActivateChild: [MsalGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@page/welcome/components/welcome-page/welcome-page.component').then(
            ({ WelcomePageComponent }) => WelcomePageComponent,
          ),
        canActivate: [systemGuard],
        data: {
          type: 'exclude',
          roles: ['Support'],
        },
      },
      {
        path: 'transactions',
        canActivate: [systemGuard],
        loadComponent: () =>
          import(
            '@page/transactions/components/transactions-page/transactions-page.component'
          ).then(m => m.TransactionsPageComponent),
      },
      {
        path: 'reconciliation',
        canActivate: [systemGuard],
        loadComponent: () =>
          import(
            '@page/reconciliation/components/reconciliation-page/reconciliation-page.component'
          ).then(({ ReconciliationPageComponent }) => ReconciliationPageComponent),
      },
      {
        path: 'account',
        canActivate: [systemGuard],
        loadComponent: () =>
          import('@page/account/components/account-page/account-page.component').then(
            ({ AccountPageComponent }) => AccountPageComponent,
          ),
        children: [
          { path: '', redirectTo: 'company', pathMatch: 'full' },
          {
            path: 'company',
            loadComponent: () =>
              import('@page/account/components/account-company/account-company.component').then(
                ({ AccountMerchantComponent }) => AccountMerchantComponent,
              ),
            canDeactivate: [DeactivateGuard],
          },
          {
            path: 'websites',
            loadComponent: () =>
              import(
                '@page/account/components/account-websites/components/account-websites.component'
              ).then(({ AccountWebsitesComponent }) => AccountWebsitesComponent),
          },
          {
            path: 'c2b',
            loadComponent: () =>
              import(
                '@page/account/components/account-c2b/components/account-c2b-page/account-c2b-page.component'
              ).then(({ AccountC2BPageComponent }) => AccountC2BPageComponent),
            canDeactivate: [DeactivateGuard],
          },
          {
            path: 'application',
            loadComponent: () =>
              import(
                '@page/account/components/account-application/account-application.component'
              ).then(({ AccountApplicationComponent }) => AccountApplicationComponent),
          },
          {
            path: 'legal_docs',
            loadComponent: () =>
              import(
                '@page/account/components/account-legal-docs/account-legal-docs.component'
              ).then(({ AccountLegalDocsComponent }) => AccountLegalDocsComponent),
          },
          {
            path: 'agreement',
            loadComponent: () =>
              import(
                '@page/account/components/account-agreement/components/account-agreement/account-agreement.component'
              ).then(({ AccountAgreementComponent }) => AccountAgreementComponent),
          },
          {
            path: 'settings',
            loadComponent: () =>
              import(
                '@page/account/components/account-settings/components/account-settings/account-settings.component'
              ).then(({ AccountSettingsComponent }) => AccountSettingsComponent),
            canActivate: [systemGuard],
            data: {
              type: 'exclude',
              roles: ['Administrator', 'Sale', 'Support'],
              redirectUrl: ['../'],
              redirectRelative: true,
            },
          },
        ],
      },
      {
        path: 'merchants-list',
        canActivate: [systemGuard],
        loadComponent: () =>
          import('@page/merchants/components/merchants-page/merchants-page.component').then(
            ({ MerchantsPageComponent }) => MerchantsPageComponent,
          ),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('@page/merchants/components/merchants-table/merchants-table.component').then(
                ({ MerchantsTableComponent }) => MerchantsTableComponent,
              ),
          },
          {
            path: ':id',
            loadComponent: () =>
              import(
                '@page/merchants/components/merchants-item/components/merchants-item/merchants-item.component'
              ).then(({ MerchantsItemComponent }) => MerchantsItemComponent),
            children: [
              { path: '', redirectTo: 'company', pathMatch: 'full' },
              {
                path: 'company',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-details/merchants-item-details.component'
                  ).then(({ MerchantsItemDetailsComponent }) => MerchantsItemDetailsComponent),
                canDeactivate: [DeactivateGuard],
              },
              {
                path: 'websites',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-websites/merchants-item-websites.component'
                  ).then(({ MerchantsItemWebsitesComponent }) => MerchantsItemWebsitesComponent),
              },
              {
                path: 'c2b',
                canActivate: [systemGuard],
                data: {
                  type: 'exclude',
                  roles: ['Sale'],
                  redirectUrl: ['../'],
                  redirectRelative: true,
                },
                canDeactivate: [DeactivateGuard],
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-c2b/components/merchants-item-c2b/merchants-item-c2b.component'
                  ).then(({ MerchantsItemC2BComponent }) => MerchantsItemC2BComponent),
              },
              {
                path: 'legal-docs',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-legal-docs/merchants-item-legal-docs.component'
                  ).then(({ MerchantsItemLegalDocsComponent }) => MerchantsItemLegalDocsComponent),
              },
              {
                path: 'nda',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-nda/merchants-item-nda.component'
                  ).then(({ MerchantsItemNdaComponent }) => MerchantsItemNdaComponent),
              },
              {
                path: 'application',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-application/merchants-item-application.component'
                  ).then(
                    ({ MerchantsItemApplicationComponent }) => MerchantsItemApplicationComponent,
                  ),
              },
              {
                path: 'agreement',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-agreement/merchants-item-agreement.component'
                  ).then(({ MerchantsItemAgreementComponent }) => MerchantsItemAgreementComponent),
              },
              {
                path: 'contacts',
                canDeactivate: [DeactivateGuard],
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-contacts/merchants-item-contacts.component'
                  ).then(({ MerchantsItemContactsComponent }) => MerchantsItemContactsComponent),
              },
              {
                path: 'transactions',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-transactions/merchants-item-transactions.component'
                  ).then(
                    ({ MerchantsItemTransactionsComponent }) => MerchantsItemTransactionsComponent,
                  ),
              },
              {
                path: 'countries',
                canDeactivate: [DeactivateGuard],
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-countries/components/merchants-item-countries/merchants-item-countries.component'
                  ).then(({ MerchantsItemCountriesComponent }) => MerchantsItemCountriesComponent),
              },
              {
                path: 'limits',
                canActivate: [systemGuard],
                data: {
                  type: 'exclude',
                  roles: ['Sale'],
                  redirectUrl: ['../'],
                  redirectRelative: true,
                },
                canDeactivate: [DeactivateGuard],
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-limits/components/merchants-item-limits/merchants-item-limits.component'
                  ).then(({ MerchantsItemLimitsComponent }) => MerchantsItemLimitsComponent),
              },
              {
                path: 'contract',
                loadComponent: () =>
                  import(
                    '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-page/merchants-item-contract-page.component'
                  ).then(
                    ({ MerchantsItemContractPageComponent }) => MerchantsItemContractPageComponent,
                  ),
                children: [
                  { path: '', redirectTo: 'general', pathMatch: 'full' },
                  {
                    path: 'general',
                    loadComponent: () =>
                      import(
                        '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-general/merchants-item-contract-general.component'
                      ).then(
                        ({ MerchantsItemContractGeneralComponent }) =>
                          MerchantsItemContractGeneralComponent,
                      ),
                    canDeactivate: [DeactivateGuard],
                  },
                  {
                    path: 'card-payins',
                    loadComponent: () =>
                      import(
                        '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/merchants-item-contract-card-payins.component'
                      ).then(
                        ({ MerchantsItemContractCardPayinsComponent }) =>
                          MerchantsItemContractCardPayinsComponent,
                      ),
                    canDeactivate: [DeactivateGuard],
                  },
                ],
              },
              // {
              //   path: 'cards-whitelisting',
              //   loadComponent: () =>
              //     import('@page/cards-whitelisting/components/cards-whitelisting-page/cards-whitelisting-page.component').then(
              //       ({ CardsWhitelistingPageComponent }) => CardsWhitelistingPageComponent,
              //     ),
              //   canActivate: [RolesGuard, CardsWhitelistingGuard],
              //   data: {
              //     excludedRoles: ['Sales', 'Support', 'Merchant', 'Refund', 'Reseller'],
              //     merchantStoreKey: 'merchant',
              //   },
              //   providers: [CardsWhitelistingDataService, CardsWhitelistingViewService],
              // },
            ],
          },
        ],
      },
      {
        path: 'my-merchants',
        canActivate: [systemGuard],
        loadComponent: () =>
          import(
            '@page/my-merchants/components/my-merchants-page/my-merchants-page.component'
          ).then(({ MyMerchantsPageComponent }) => MyMerchantsPageComponent),
        children: [
          {
            path: '',
            loadComponent: () =>
              import(
                '@page/my-merchants/components/my-merchants-table/my-merchants-table.component'
              ).then(({ MyMerchantsTableComponent }) => MyMerchantsTableComponent),
          },
        ],
      },
      {
        path: 'integration',
        loadComponent: () =>
          import('@page/integration/components/integration-page/integration-page.component').then(
            ({ IntegrationPageComponent }) => IntegrationPageComponent,
          ),
        canActivate: [systemGuard],
      },
      {
        path: 'reports',
        canActivate: [systemGuard],
        loadComponent: () =>
          import('@page/reports/components/reports-page/reports-page.component').then(
            ({ ReportsPageComponent }) => ReportsPageComponent,
          ),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('@page/reports/components/reports-table/reports-table.component').then(
                ({ ReportsTableComponent }) => ReportsTableComponent,
              ),
          },
        ],
      },
      {
        path: 'trusted-payments',
        canActivate: [systemGuard],
        canDeactivate: [DeactivateGuard],
        loadComponent: () =>
          import(
            '@page/trusted-payments/components/trusted-payments-page/trusted-payments-page.component'
          ).then(({ TrustedPaymentsPageComponent }) => TrustedPaymentsPageComponent),
      },
      {
        path: 'settlement',
        canActivate: [systemGuard],
        loadComponent: () =>
          import('@page/settlement/components/settlement-page/settlement-page.component').then(
            ({ SettlementPageComponent }) => SettlementPageComponent,
          ),
        children: [
          { path: '', redirectTo: 'refills-and-nettings', pathMatch: 'full' },
          {
            path: 'refills-and-nettings',
            loadComponent: () =>
              import(
                '@page/settlement/components/settlement-refills-and-nettings/components/settlement-refills-and-nettings/settlement-refills-and-nettings.component'
              ).then(
                ({ SettlementRefillsAndNettingsComponent }) =>
                  SettlementRefillsAndNettingsComponent,
              ),
          },
        ],
      },
      {
        path: 'settings',
        canActivate: [systemGuard],
        loadComponent: () =>
          import('@page/settings/components/settings-page/settings-page.component').then(
            ({ SettingsPageComponent }) => SettingsPageComponent,
          ),
        children: [
          { path: '', redirectTo: 'contacts', pathMatch: 'full' },
          {
            path: 'contacts',
            canDeactivate: [DeactivateGuard],
            loadComponent: () =>
              import('@page/settings/components/contacts/contacts.component').then(
                ({ ContactsComponent }) => ContactsComponent,
              ),
          },
        ],
      },

      // *Onboarding guard
      {
        path: 'onboarding',
        canActivate: [systemGuard],
        canActivateChild: [stepStatusGuard],
        loadComponent: () =>
          import('@page/onboardingV2/components/onboarding-page/onboarding-page.component').then(
            ({ OnboardingPageComponent }) => OnboardingPageComponent,
          ),
        children: [
          { path: '', redirectTo: 'final-review', pathMatch: 'full' },
          {
            path: 'application',
            loadComponent: () =>
              import(
                '@page/onboardingV2/components/onboarding-application/onboarding-application.component'
              ).then(({ OnboardingApplicationComponent }) => OnboardingApplicationComponent),
            canDeactivate: [DeactivateGuard],
          },
          {
            path: 'control',
            loadComponent: () =>
              import(
                '@page/onboardingV2/components/onboarding-control/onboarding-control.component'
              ).then(({ OnboardingControlComponent }) => OnboardingControlComponent),
          },
          {
            path: 'websites',
            loadComponent: () =>
              import(
                '@page/onboardingV2/components/onboarding-websites/onboarding-websites.component'
              ).then(({ OnboardingWebsitesComponent }) => OnboardingWebsitesComponent),
            canDeactivate: [DeactivateGuard],
          },
          {
            path: 'final-review',
            loadComponent: () =>
              import(
                '@page/onboardingV2/components/onboarding-final-review/onboarding-final-review.component'
              ).then(({ OnboardingFinalReviewComponent }) => OnboardingFinalReviewComponent),
          },
        ],
      },
      {
        path: 'payouts',
        canActivate: [systemGuard],
        loadComponent: () =>
          import('@page/payouts/components/payouts-page/payouts-page.component').then(
            ({ PayoutsPageComponent }) => PayoutsPageComponent,
          ),
      },
      {
        path: 'short-links',
        providers: [ShortLinksGuard],
        canActivate: [systemGuard, ShortLinksGuard],
        loadComponent: () =>
          import('@page/short-links/components/short-links-page/short-links-page.component').then(
            ({ ShortLinksPageComponent }) => ShortLinksPageComponent,
          ),
        canDeactivate: [DeactivateGuard],
      },
      // {
      //   path: 'cards-whitelisting',
      //   canActivate: [SystemGuard, CardsWhitelistingGuard],
      //   data: {
      //     type: 'exclude',
      //     roles: ['Administrator', 'Sale', 'Support'],
      //     merchantStoreKey: 'accountMerchant',
      //   },
      //   loadComponent: () =>
      //     import('@page/cards-whitelisting/components/cards-whitelisting-page/cards-whitelisting-page.component').then(
      //       ({ CardsWhitelistingPageComponent }) => CardsWhitelistingPageComponent
      //     ),
      //   providers: [CardsWhitelistingDataService, CardsWhitelistingViewService],
      // },
    ],
  },
  {
    path: 'logout',
    loadComponent: () => import('./pages/logout/logout.component').then(m => m.LogoutComponent),
    canActivate: [MsalGuard],
  },
  {
    path: 'outer-integration',
    loadComponent: () =>
      import(
        './pages/integration-outer/components/integration-outer-page/integration-outer-page.component'
      ).then(m => m.IntegrationOuterPageComponent),
  },
  {
    providers: [InviteLinkGuard],
    path: 'invite-link',
    loadComponent: () =>
      import('./pages/invite-link/components/invite-link/invite-link.component').then(
        ({ InviteLinkComponent }) => InviteLinkComponent,
      ),
    canActivate: [InviteLinkGuard],
  },
  {
    path: 'onboarding/processing',
    loadComponent: () =>
      import('@page/onboardingV2/components/onboarding-loading/onboarding-loading.component').then(
        ({ OnboardingLoadingComponent }) => OnboardingLoadingComponent,
      ),
    canActivate: [onboardingLoadingGuard],
  },
  {
    path: '**',
    redirectTo: '/',
    pathMatch: 'full',
  },
];

export const appRoutingProviders: Provider = [
  provideRouter(
    routes,
    withRouterConfig({ paramsInheritanceStrategy: 'always' }),
    withPreloading(PreloadAllModules),
  ),
];
