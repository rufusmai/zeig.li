import { useLocale, useTranslations } from 'next-intl';

import type { Locale } from '@/shared/locale';

/**
 * zeig.li has no legal pages of its own: the imprint and the privacy policy of
 * rufusmai.com cover it (the privacy policy in its section #zeig-li)
 */
const LEGAL_PAGES: Record<Locale, { imprint: string; privacy: string }> = {
  de: {
    imprint: 'https://rufusmai.com/de/impressum',
    privacy: 'https://rufusmai.com/de/datenschutz',
  },
  en: {
    imprint: 'https://rufusmai.com/en/imprint',
    privacy: 'https://rufusmai.com/en/privacy',
  },
};

const LegalLinks = () => {
  const t = useTranslations('Footer');
  const pages = LEGAL_PAGES[useLocale()];

  return (
    <>
      <a
        href={pages.imprint}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        {t('imprint')}
      </a>
      <span aria-hidden="true" className="mx-2">
        ·
      </span>
      <a
        href={pages.privacy}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        {t('privacy')}
      </a>
    </>
  );
};

export default LegalLinks;
