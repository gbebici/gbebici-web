import type { Metadata } from "next";
import { Inter, Archivo_Black } from 'next/font/google';
import "./globals.css";
import Script from 'next/script';


// Configurando a Inter como fonte principal (textos em geral)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

// Configurando a Archivo Black para títulos (tem peso único 400)
const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading', // Nome semântico para títulos
  display: 'swap',
});

export const metadata: Metadata = {
  // Domínio oficial: permite que /shows e /blog gerem links canônicos corretos.
  metadataBase: new URL("https://www.gabrielbebici.com"),
  title: "Gabriel Bebici | Professional Music Producer & Mixing Engineer",
  description: "High-end music production, mixing, and mastering services for international artists worldwide.",
  keywords: ["Music Producer", "Mixing", "Mastering", "International"],
  openGraph: {
    title: "Gabriel | Professional Music Production",
    description: "Elevate your sound with world-class production.",
    url: "https://gabrielmusic.com",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GTM_ID = 'GTM-5CJCC5CH';

  return (
    <html lang="en">
      <head>
        {/* Injecting GTM */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${archivoBlack.variable} antialiased`}>

        {/* Noscript */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}