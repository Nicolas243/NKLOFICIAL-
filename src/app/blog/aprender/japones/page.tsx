import type { Metadata } from 'next';
import { LanguageLearningPage } from '@/components/language-learning-page';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aprenda japonês do zero',
  description: 'Guia gratuito de japonês com hiragana, katakana, partículas essenciais, prática e plano de 90 dias.',
  alternates: { canonical: absoluteSiteUrl('/blog/aprender/japones') },
};

export default function JapaneseLearningPage() {
  return <LanguageLearningPage slug="japones" />;
}
