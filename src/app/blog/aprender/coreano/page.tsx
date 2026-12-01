import type { Metadata } from 'next';
import { LanguageLearningPage } from '@/components/language-learning-page';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aprenda coreano do zero',
  description: 'Guia gratuito de coreano com hangul, pronúncia, níveis de polidez, prática e plano de 90 dias.',
  alternates: { canonical: absoluteSiteUrl('/blog/aprender/coreano') },
};

export default function KoreanLearningPage() {
  return <LanguageLearningPage slug="coreano" />;
}
