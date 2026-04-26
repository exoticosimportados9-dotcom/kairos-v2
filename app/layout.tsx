import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kairos | Plataforma de Ventas con IA",
  description: "Plataforma corporativa de IA para automatizar ventas y atención al cliente en WhatsApp, Instagram y Facebook.",
  keywords: ["chatbot", "IA", "WhatsApp", "ventas automáticas", "inteligencia artificial", "LATAM"],
  authors: [{ name: "Grupo Kairos" }],
  openGraph: {
    title: "Kairos | Plataforma de Ventas con IA",
    description: "Multiplica tus ventas con la IA más avanzada de LATAM. Atención 24/7, cierre automático de ventas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
