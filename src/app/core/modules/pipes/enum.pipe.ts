import { Pipe, PipeTransform } from '@angular/core';
import { EnApplicationStatus, EnApplicationStatusAppearance } from '@core/enums/application.enums';
import { EnCurrencyFull } from '@core/enums/currency.enum';
import { EnFileStatus, EnFileStatusAppearance } from '@core/enums/files.enums';
import { EnMask } from '@core/enums/mask.enums';
import {
  EnWebsitesStatus,
  EnWebsitesStatusAppearance,
  EnWebsitesStatusReason,
} from '@core/enums/websites.enums';
import { EnTable } from '@core/ui/table/enums/table.enum';
import { EnMerchantLimits } from '@page/merchants/components/merchants-item/components/merchants-item-limits/enums/merchants-item-limits.enums';
import { EnWelcomeStepStatus, EnWelcomeStepValue } from '@page/welcome/enums/welcome.enums';
import {
  EnCompanyRiskAppearance,
  EnCompanyStatus,
  EnCompanyStatusAppearance,
  EnCompanyStatusIcon,
} from '@store/modules/account/enums/account.enums';
import {
  EnDocumentsStatus,
  EnDocumentsStatusAppearance,
  EnDocumentsStatusIcons,
  EnDocumentsStatusTypes,
} from '@store/modules/documents/enums/documents.enums';
import {
  EnMerchantStatus,
  EnMerchantStatusAppearance,
  EnMerchantStatusAppearanceOld,
  EnMerchantStatusIcon,
} from '@store/modules/merchants/enums/merchants.enums';
import { EnPayoutStatus } from '@store/modules/payouts/enums/payouts.store.enums';
import {
  EnReconciliationStatus,
  EnReconciliationStatusTypes,
} from '@store/modules/reconciliation/enums/reconciliation.enums';
import { EnReportStatus, EnReportType } from '@store/modules/reports/enums/reports.enums';
import {
  EnRefillsAndNettingsStatus,
  EnRefillsAndNettingsStatusType,
  EnRefillsAndNettingsType,
} from '@store/modules/settlement/enums/settlement.enums';
import {
  EnTransactionsRefundStatus,
  EnTransactionsStatus,
} from '@store/modules/transactions/enums/transactions.enum';

const ENUMS = {
  // *SHARED
  mask: EnMask,

  // * Table

  table: EnTable,

  // *Documents
  'document-status': EnDocumentsStatus,
  'document-status-type': EnDocumentsStatusTypes,
  'document-status-icon': EnDocumentsStatusIcons,
  'document-status-appearance': EnDocumentsStatusAppearance,

  //*Application
  'application-status': EnApplicationStatus,
  'application-status-appearance': EnApplicationStatusAppearance,

  //  *Welcome
  'welcome-step-status': EnWelcomeStepStatus,
  'welcome-step-value': EnWelcomeStepValue,

  // *Payouts
  'payout-status': EnPayoutStatus,
  // *Transactions
  'refund-status': EnTransactionsRefundStatus,
  'transaction-status': EnTransactionsStatus,
  // *Merchants
  'merchant-status': EnMerchantStatus,
  'merchant-status-appearance': EnMerchantStatusAppearance,
  'merchant-status-appearance-old': EnMerchantStatusAppearanceOld,
  'merchant-status-icons': EnMerchantStatusIcon,
  'merchant-limits': EnMerchantLimits,
  // *Company details
  'company-status': EnCompanyStatus,
  'company-status-appearance': EnCompanyStatusAppearance,
  'company-status-icons': EnCompanyStatusIcon,
  'company-risk-appearance': EnCompanyRiskAppearance,
  // *Report
  'report-status': EnReportStatus,
  'report-type': EnReportType,
  // *Websites
  'websites-status': EnWebsitesStatus,
  'websites-reason': EnWebsitesStatusReason,
  'websites-status-appearance': EnWebsitesStatusAppearance,
  // *Reconciliations
  'reconciliation-status': EnReconciliationStatus,
  'reconciliation-status-type': EnReconciliationStatusTypes,
  // *Refills-and-Nettings
  'refills-and-nettings-type': EnRefillsAndNettingsType,
  'refills-and-nettings-status': EnRefillsAndNettingsStatus,
  'refills-and-nettings-status-type': EnRefillsAndNettingsStatusType,
  // *File Status
  'file-status': EnFileStatus,
  'file-status-appearance': EnFileStatusAppearance,
  currency: EnCurrencyFull,
} as const;

@Pipe({
  standalone: true,
  name: 'enum',
})
export class EnumPipe implements PipeTransform {
  transform(value: any, type: keyof typeof ENUMS) {
    return (ENUMS[type] as any)[value];
  }
}
