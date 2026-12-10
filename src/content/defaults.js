import { translations } from '../i18n/translations';
import { serviceDetails } from '../i18n/serviceDetails';
import { SITE } from '../config/site';

export const DEFAULT_CONTENT = {
  site: {
    phone: SITE.phone,
    phoneTel: SITE.phoneTel,
    whatsapp: SITE.whatsapp,
    logo: SITE.logo,
    guidePhoto: SITE.guidePhoto,
  },
  copy: translations,
  details: serviceDetails,
  media: {},
};
