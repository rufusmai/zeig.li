import LegalLinks from '@/components/layout/legalLinks';

/**
 * Footer of the pages visitors of a short link land on: only the legal links,
 * the language switch would lose the slug of the query string
 */
const SmallFooter = () => {
  return (
    <footer className="mt-auto p-2 text-center text-xs text-gray-500 dark:text-gray-400">
      <LegalLinks />
    </footer>
  );
};

export default SmallFooter;
