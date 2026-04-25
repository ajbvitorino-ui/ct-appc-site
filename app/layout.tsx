import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ct-appc-site.vercel.app"),
  title: "CT APPC | Comissão de Trabalhadores",
  description:
    "Site oficial da Comissão de Trabalhadores da Associação do Porto de Paralisia Cerebral (CT APPC).",
  keywords: [
    "CT APPC",
    "Comissão de Trabalhadores",
    "APPC",
    "Porto",
    "Comunicados",
    "Documentos",
  ],
  openGraph: {
    title: "CT APPC | Comissão de Trabalhadores",
    description:
      "Informação, comunicados e documentos da Comissão de Trabalhadores da APPC.",
    type: "website",
    locale: "pt_PT",
    siteName: "CT APPC",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800">
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Logo CT APPC"
                className="h-10 w-auto sm:h-11"
                width={184}
                height={44}
                priority
              />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#0D9488]">CT APPC</p>
                <p className="text-xs text-slate-600 sm:text-sm">
                  Comissão de Trabalhadores
                </p>
              </div>
            </Link>
            <nav className="flex flex-wrap items-center justify-end gap-2 text-sm font-medium">
              <Link className="nav-link" href="/">
                Início
              </Link>
              <Link className="nav-link" href="/quem-somos">
                Quem Somos
              </Link>
              <Link className="nav-link" href="/noticias">
                Notícias
              </Link>
              <Link className="nav-link" href="/documentos">
                Documentos
              </Link>
              <Link className="nav-link" href="/contactos">
                Contactos
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 text-sm text-slate-600 sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} CT APPC — Associação do Porto de Paralisia Cerebral.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
