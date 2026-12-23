import type { Metadata } from 'next';
import { getProfessorsDirectory, type ProfessorCard } from '@/actions/directory';
import { absoluteSiteUrl } from '@/lib/site';
import { ProfessorsDirectoryClient } from './professores-client';

export const metadata: Metadata = {
  title: 'Diretório de Professores de Música',
  description: 'Encontre professores de violino, viola, violoncelo e instrumentos de cordas para aulas online ou presenciais.',
  alternates: { canonical: absoluteSiteUrl('/professores') },
};

const fallbackProfessors: ProfessorCard[] = [
  {
  id: 'demo-professor-1',
  name: 'Lívia Ramos Música',
  bio: 'Aulas individuais de violino para iniciantes e músicos intermediários.',
  instrumento: 'Violino',
  anosExperiencia: 12,
  city: 'Rio de Janeiro',
  state: 'RJ',
  planType: 'free',
  },
  {
  id: 'demo-professor-2',
  name: 'Estúdio Renato Alves',
  bio: 'Aulas de viola com planos de estudo personalizados.',
  instrumento: 'Viola',
  anosExperiencia: 15,
  city: 'Recife',
  state: 'PE',
  planType: 'free',
  },
  {
  id: 'demo-professor-3',
  name: 'Música em Camadas',
  bio: 'Ensino de violoncelo para jovens e adultos.',
  instrumento: 'Violoncelo',
  anosExperiencia: 10,
  city: 'Porto Alegre',
  state: 'RS',
  planType: 'free',
  },
];

export default async function ProfessoresPage() {
  let directory: ProfessorCard[] = [];
  try {
  directory = await getProfessorsDirectory();
  } catch (error) {
  console.error('[professores] Diretório indisponível:', error instanceof Error ? error.message : 'erro desconhecido');
  }
  const profiles = directory.length > 0 ? directory : fallbackProfessors;

  return (
    <main className="min-h-screen pt-[120px] pb-12 flex flex-col max-w-7xl mx-auto px-4">
      <div className="mb-10">
        <h1 className="font-playfair text-4xl font-bold text-foreground">Professores</h1>
        <p className="text-neutral-500 mt-2">
          Encontre professores de violino, viola, violoncelo e teoria musical.
          {' Agende sua aula de vídeo direto pela plataforma.'}
        </p>
      </div>

      <ProfessorsDirectoryClient profiles={profiles} />
    </main>
  );
}