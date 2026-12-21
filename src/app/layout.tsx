import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

const description =
  'Ingeniero de sistemas y desarrollador full-stack. Automatizo la operación de empresas con software a medida e IA que se ejecuta en local.';

export const metadata: Metadata = {
  metadataBase: new URL('https://portafolio.moralesluna.com'),
  title: 'Venancio Morales · Ingeniero de sistemas y desarrollador full-stack',
  description,
  openGraph: {
    title: 'Venancio Morales · Sistemas, desarrollo e IA local',
    description,
    url: 'https://portafolio.moralesluna.com',
    locale: 'es_ES',
    type: 'website',
    images: ['/retrato_profesional_inventado.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
