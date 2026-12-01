import type { Metadata } from 'next';
import { LanguageLearningPage } from '@/components/language-learning-page';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aprenda árabe do zero',
  description: 'Guia gratuito de árabe com alfabeto, leitura da direita para a esquerda, frases essenciais e plano de 90 dias.',
  alternates: { canonical: absoluteSiteUrl('/blog/aprender/arabe') },
};

export default function ArabicLearningPage() {
  return <LanguageLearningPage slug="arabe" />;
}
