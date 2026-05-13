import { ListOption } from '@core/classes/ListOption';
import { EnWelcomeStepValue } from '@page/welcome/enums/welcome.enums';
import { EnManagerContact } from '@store/modules/managers/enums/managers.enums';

export const WelcomeDB = {
  manager: {
    descriptions: {
      personal: 'Your account manager',
      noda: 'Your account manager is not assigned yet.',
    },
    contacts: [
      new ListOption({
        title: 'Telegram',
        iconMode: 'social-cdn',
        icon: 'icon-telegram',
        item: null,
      }).setID(EnManagerContact.Telegram),
      new ListOption({
        title: 'Whatsapp',
        iconMode: 'social-cdn',
        icon: 'icon-whatsapp',
        item: null,
      }).setID(EnManagerContact.WhatsApp),
      new ListOption({
        title: 'Email',
        iconMode: 'material',
        icon: 'mail_outline',
        item: null,
      }).setID(EnManagerContact.Email),
      new ListOption({
        title: 'LinkedIn',
        iconMode: 'social-cdn',
        icon: 'icon-linkedin',
        item: null,
      }).setID(EnManagerContact.LinkedIn),
    ],
  },
  steps: {
    items: [
      new ListOption({
        title: 'Perform Initial Registration',
        item: null,
        type: null,
        path: null,
        tags: null,
        description: null,
      }).setID(EnWelcomeStepValue.Registration),
      new ListOption({
        title: 'Complete the application',
        item: null,
        type: null,
        path: '/account/application',
        tags: [
          new ListOption({
            icon: 'drive_file_rename_outline',
            title: '10 mins',
          }),
          new ListOption({
            icon: 'done_outline',
            title: '48 hrs',
          }),
        ],
      }).setID(EnWelcomeStepValue.Application),
      new ListOption({
        title: 'Sign off Agreement',
        item: null,
        type: null,
        path: '/account/agreement',
        actionTitle: 'Sing Agreement',
        tags: [
          new ListOption({
            icon: 'drive_file_rename_outline',
            title: '5 mins',
          }),
          new ListOption({
            icon: 'done_outline',
            title: '24 hrs',
          }),
        ],
        description: 'This final step you have to do at the end of the whole proccess',
      }).setID(EnWelcomeStepValue.Agreement),
      new ListOption({
        title: 'All Set',
        item: null,
        type: null,
        path: null,
        tags: null,
        description: null,
      }).setID(EnWelcomeStepValue.All),
    ],
  },
} as const;
