import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const description =
  "OnePost es la red social donde solo puedes publicar un mensaje cada 24 horas. Menos ruido, más intención. Únete a la conversación consciente.";

export const metadata: Metadata = {
  title: {
    default: "OnePost — Un mensaje cada 24 horas",
    template: "%s | OnePost",
  },
  description,
  icons: {
    icon: "/icon.svg",
  },
  keywords: [
    "red social",
    "mensaje diario",
    "comunicación consciente",
    "one post per day",
    "minimalismo digital",
    "red social minimalista",
  ],
  authors: [{ name: "OnePost" }],
  creator: "OnePost",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "OnePost",
    title: "OnePost — Un mensaje cada 24 horas",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "OnePost — Un mensaje cada 24 horas",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn("h-full antialiased", "font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
