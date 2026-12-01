import type { Metadata } from 'next';
import { LanguageGuideSalesPage, getLanguageGuideMetadata } from '@/components/sales/language-guide-sales-page';

export const metadata: Metadata = getLanguageGuideMetadata('coreano');

export default function Page() {
  return <LanguageGuideSalesPage slug="coreano" />;
}
