import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';
import { PAGES } from '@/lib/i18n';

const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const rateLimiter = new Ratelimit({
    redis: redis,
    limiter: Ratelimit.slidingWindow(3, '1 h'),
    analytics: true,
    prefix: '@upstash/ratelimit',
});

// Idioma: cada página principal existe em português (endereço principal) e em inglês (/en).
const PT_TO_EN: Record<string, string> = Object.fromEntries(Object.values(PAGES).map((p) => [p.pt, p.en]));
const EN_TO_PT: Record<string, string> = Object.fromEntries(Object.values(PAGES).map((p) => [p.en, p.pt]));
const LANG_COOKIE = 'lang';
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|lighthouse|vercel/i;

// Navegador sem português na lista de idiomas aceitos vai para a versão em inglês.
const prefersPortuguese = (acceptLanguage: string | null) =>
    !acceptLanguage || acceptLanguage.toLowerCase().split(',').some((part) => part.trim().startsWith('pt'));

const redirectTo = (req: NextRequest, pathname: string) => {
    const url = req.nextUrl.clone();
    url.pathname = pathname;
    url.searchParams.delete('lang');
    return NextResponse.redirect(url, 307);
};

// Decide se a página precisa trocar de idioma. Ordem: botão PT/EN (?lang=), escolha guardada, idioma do navegador.
const languageRedirect = (req: NextRequest): NextResponse | null => {
    const path = req.nextUrl.pathname;
    const asked = req.nextUrl.searchParams.get('lang');
    if (asked === 'pt' || asked === 'en') {
        const target = asked === 'en' ? (PT_TO_EN[path] ?? path) : (EN_TO_PT[path] ?? path);
        const res = redirectTo(req, target);
        res.cookies.set(LANG_COOKIE, asked, { maxAge: 60 * 60 * 24 * 365, path: '/', sameSite: 'lax' });
        return res;
    }
    const saved = req.cookies.get(LANG_COOKIE)?.value;
    if (saved === 'en' && PT_TO_EN[path]) return redirectTo(req, PT_TO_EN[path]);
    if (saved === 'pt' && EN_TO_PT[path]) return redirectTo(req, EN_TO_PT[path]);
    if (!saved && PT_TO_EN[path] && !BOT.test(req.headers.get('user-agent') ?? '') && !prefersPortuguese(req.headers.get('accept-language'))) {
        return redirectTo(req, PT_TO_EN[path]);
    }
    return null;
};

export async function proxy(req: NextRequest) {

    if (req.method === 'GET' && !req.nextUrl.pathname.startsWith('/api')) {
        const redirect = languageRedirect(req);
        if (redirect) return redirect;
    }

    if (req.nextUrl.pathname.startsWith('/api/send')) {
        const forwardedFor = req.headers.get('x-forwarded-for');
        const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';
        const { success, limit, remaining, reset } = await rateLimiter.limit(ip);

        if (!success) {
            return NextResponse.json(
                { error: 'Too many emails were sent, try again later', message: 'Rate limit exceeded' },
                { status: 429, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
            );
        }
    }

    const cspHeader = `
        default-src 'self' https://wa.me https://api.whatsapp.com;
        script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.googleadservices.com https://*.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://www.google.com https://*.google.com https://www.google.com.br https://*.google.com.br https://www.youtube.com;
        script-src-elem 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.googleadservices.com https://*.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://www.google.com https://*.google.com https://www.google.com.br https://*.google.com.br https://www.youtube.com;
        style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
        font-src 'self' 'unsafe-inline' https://fonts.gstatic.com;
        img-src 'self' blob: data: https://*.googletagmanager.com https://*.google-analytics.com https://*.doubleclick.net https://*.google.com https://www.google.com.br https://*.google.com.br https://img.youtube.com;
        connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googleadservices.com https://*.googleadservices.com https://*.googletagmanager.com https://*.doubleclick.net https://*.google.com https://www.google.com.br https://*.google.com.br https://api.whatsapp.com https://wa.me/;
        frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://open.spotify.com;
    `.replace(/\s{2,}/g, ' ').trim();

    const response = NextResponse.next();
    response.headers.set('Content-Security-Policy', cspHeader);

    return response;
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
}