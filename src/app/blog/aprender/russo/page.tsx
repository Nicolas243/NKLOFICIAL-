import type { Metadata } from 'next';
import { LanguageLearningPage } from '@/components/language-learning-page';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aprenda russo do zero',
  description: 'Guia gratuito de russo com alfabeto cirílico, pronúncia, casos essenciais, prática e plano de 90 dias.',
  alternates: { canonical: absoluteSiteUrl('/blog/aprender/russo') },
};

export default function RussianLearningPage() {
  return <LanguageLearningPage slug="russo" />;
}
