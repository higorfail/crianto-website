import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRIANTO — Visual Intelligence for Launches",
  description: "Estúdio de inteligência visual para lançamentos imobiliários premium.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
