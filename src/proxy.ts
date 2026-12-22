import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

const ADMIN_PATH_PREFIX = '/admin';
const PARTNER_ADMIN_PATH_PREFIX = '/programas/admin';

function hasSupabaseAuthCookie(request: NextRequest): boolean {
  return request.cookies.getAll().some((cookie) => cookie.name.startsWith('sb-'));
}

export async function proxy(request: NextRequest) {
  const rawPathname = request.nextUrl.pathname;

  if (!hasSupabaseAuthCookie(request)) {
    if (
      rawPathname === ADMIN_PATH_PREFIX
      || rawPathname.startsWith(`${ADMIN_PATH_PREFIX}/`)
      || rawPathname === PARTNER_ADMIN_PATH_PREFIX
      || rawPathname.startsWith(`${PARTNER_ADMIN_PATH_PREFIX}/`)
    ) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('next', rawPathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next({ request });
  }

  const { response, user } = await updateSession(request);

  // ADMIN MIDDLEWARE (convencao Next 16 — o proxy substitui o middleware):
  // a area administrativa exige sessao autenticada. A verificacao de role
  // 'admin' e reforçada na pagina (Server Component com acesso ao banco).
  if (
    rawPathname === ADMIN_PATH_PREFIX
    || rawPathname.startsWith(`${ADMIN_PATH_PREFIX}/`)
    || rawPathname === PARTNER_ADMIN_PATH_PREFIX
    || rawPathname.startsWith(`${PARTNER_ADMIN_PATH_PREFIX}/`)
  ) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('next', rawPathname);
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  /*
   * Executa o proxy apenas em rotas autenticadas, de admin ou de checkout.
   * Paginas publicas, assets estaticos, crawlers e APIs stateless passam direto
   * pela CDN/Next.js sem consumir invocacoes de Edge Middleware.
   */
  matcher: [
    '/admin',
    '/admin/:path*',
    '/programas/admin',
    '/programas/admin/:path*',
    '/minha-conta',
    '/minha-conta/:path*',
    '/perfil',
    '/perfil/:path*',
    '/dashboard',
    '/dashboard/:path*',
    '/aluno',
    '/aluno/:path*',
    '/meu-setup',
    '/meu-setup/:path*',
    '/ia/curso',
    '/ia/curso/:path*',
    '/ia/ferramentas',
    '/ia/ferramentas/:path*',
    '/ia/progresso',
    '/ia/progresso/:path*',
    '/ia/prompts',
    '/ia/prompts/:path*',
    '/ia/resultado',
    '/ia/resultado/:path*',
    '/quiz-negocios',
    '/quiz-negocios/:path*',
    '/checkout',
    '/checkout/:path*',
    '/app',
    '/app/:path*',
    '/login',
    '/login/:path*',
    '/auth',
    '/auth/:path*',
  ],
};
