import './globals.css';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/source-sans-3';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE } from '@/lib/content';
import { Wrap } from '@/components/ui';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: { default: `${SITE.short}: ${SITE.tagline}`, template: `%s | ${SITE.short}` },
  description:
    'School-based programmes that help children build self-awareness, explore careers, develop entrepreneurial thinking and grow in character.',
};

export default function Root({ children }: { children: React.ReactNode }) {
  const to = SITE.email;
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <footer className="bg-ink text-chalk py-10 mt-8">
          <Wrap className="grid gap-6 md:grid-cols-3 text-base">
            <div>
              <p className="font-display font-bold">{SITE.name}</p>
              <p>{SITE.tagline}</p>
            </div>
            <div>
              <p className="font-display font-bold">Contact</p>
              {to && (
                <p>
                  <a className="underline" href={`mailto:${to}`}>
                    {to}
                  </a>
                </p>
              )}
              {SITE.whatsapp && (
                <p>
                  <a className="underline" href={`https://wa.me/${SITE.whatsapp}`}>
                    WhatsApp: +{SITE.whatsapp}
                  </a>
                </p>
              )}
              <p>
                <Link className="underline" href="/contact/">
                  All contact options
                </Link>
              </p>
            </div>
            <div>
              <p className="font-display font-bold">Policies</p>
              <p>
                <Link className="underline" href="/privacy/">
                  Privacy
                </Link>
              </p>
              <p>
                <Link className="underline" href="/safeguarding/">
                  Safeguarding
                </Link>
              </p>
            </div>
          </Wrap>
        </footer>
      </body>
    </html>
  );
}
